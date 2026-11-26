require('dotenv').config();
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const imgbbUploader = require('imgbb-uploader');

// =====================================================
// CONFIG
// =====================================================
const ZERNIO_API = 'https://zernio.com/api/v1';
const ZERNIO_API_KEY = process.env.ZERNIO_API_KEY;
const IG_ACCOUNT = process.env.ZERNIO_INSTAGRAM_ACCOUNT_ID;
const LI_ACCOUNT = process.env.ZERNIO_LINKEDIN_ACCOUNT_ID;
const IMGBB_API_KEY = process.env.IMGBB_API_KEY;
const TIMEZONE = process.env.TIMEZONE || 'America/Sao_Paulo';
const IMGBB_EXPIRATION = 172800; // 48h

if (!ZERNIO_API_KEY || !IG_ACCOUNT || !LI_ACCOUNT || !IMGBB_API_KEY) {
  console.error('ERRO: variaveis de ambiente faltando. Verifique .env (ZERNIO_API_KEY, ZERNIO_INSTAGRAM_ACCOUNT_ID, ZERNIO_LINKEDIN_ACCOUNT_ID, IMGBB_API_KEY).');
  process.exit(1);
}

// Contadores globais para o resumo final
const stats = { posts_ok: 0, posts_fail: 0, uploads_ok: 0, uploads_fail: 0 };

// =====================================================
// HELPERS DE DATA / TIMEZONE
// =====================================================

// Retorna 'YYYY-MM-DD' do dia atual em BRT (UTC-3), independente do TZ do SO.
function dataHojeBRT() {
  const nowUtc = new Date();
  const brtMs = nowUtc.getTime() - (3 * 60 * 60 * 1000);
  return new Date(brtMs).toISOString().split('T')[0];
}

// Retorna 'YYYY-MM-DD' do dia seguinte em BRT.
function dataAmanhaBRT() {
  const nowUtc = new Date();
  const brtAmanhaMs = nowUtc.getTime() - (3 * 60 * 60 * 1000) + (24 * 60 * 60 * 1000);
  return new Date(brtAmanhaMs).toISOString().split('T')[0];
}

// Monta scheduledFor no formato ISO LOCAL sem Z (ex: '2026-04-28T09:00:00').
// O Zernio interpreta junto com o campo `timezone: America/Sao_Paulo`.
function montarScheduledFor(dataYYYYMMDD, horaInteiro) {
  const hh = String(horaInteiro).padStart(2, '0');
  return dataYYYYMMDD + 'T' + hh + ':00:00';
}

// =====================================================
// PARSE DO legendas_HOJE.md
// =====================================================
//
// Formato esperado:
//   # Legendas de HOJE (...)
//   ## Carrossel 1 (9h) - slug-do-carrossel-1
//   ### Instagram
//   <legenda IG>
//   ### LinkedIn
//   <legenda LI>
//   ## Carrossel 2 (18h) - slug-do-carrossel-2
//   ### Instagram
//   <legenda IG>
//   ### LinkedIn
//   <legenda LI>

function parseLegendas(filePath) {
  const conteudo = fs.readFileSync(filePath, 'utf-8');
  const carrosseis = [];

  // Quebra em blocos por "## Carrossel " (descarta o cabeçalho global "# ...").
  const blocos = conteudo.split(/^## Carrossel\s+/m).slice(1);

  for (const bloco of blocos) {
    const linhas = bloco.split('\n');
    const cabecalho = linhas[0].trim();

    // Cabeçalho esperado: "1 (9h) - slug-do-carrossel"
    const m = cabecalho.match(/^(\d+)\s*\(\s*(\d+)\s*h\s*\)\s*-\s*(.+?)\s*$/i);
    if (!m) {
      console.warn('  ! ignorando bloco com cabecalho invalido: "' + cabecalho + '"');
      continue;
    }

    const numero = parseInt(m[1], 10);
    const hora = parseInt(m[2], 10);
    const slug = m[3].trim();

    const corpo = linhas.slice(1).join('\n');

    const igMatch = corpo.match(/###\s*Instagram\s*\n([\s\S]*?)(?:\n###\s|$)/);
    const liMatch = corpo.match(/###\s*LinkedIn\s*\n([\s\S]*?)$/);

    carrosseis.push({
      numero: numero,
      hora: hora,
      slug: slug,
      legendaIG: igMatch ? igMatch[1].trim() : '',
      legendaLI: liMatch ? liMatch[1].trim() : ''
    });
  }

  return carrosseis;
}

// =====================================================
// IMGBB — UPLOAD DE 1 CARROSSEL × 1 PLATAFORMA
// =====================================================
//
// Lê os 5 JPGs da plataforma na pasta do carrossel, envia pro ImgBB,
// retorna array de 5 URLs públicas (na ordem natural slide-1..slide-5).
// Se algum slide falhar, registra no stats e segue tentando os outros;
// no fim retorna o array com as URLs que conseguiu (pode ter < 5).

async function uploadCarrosselImages(pastaCarrossel, plataforma) {
  const arquivos = fs.readdirSync(pastaCarrossel)
    .filter(f => f.endsWith('-' + plataforma + '.jpg'))
    .sort();

  if (arquivos.length === 0) {
    console.warn('  ! nenhum JPG encontrado para plataforma "' + plataforma + '" em ' + pastaCarrossel);
    return [];
  }

  const urls = [];
  for (let i = 0; i < arquivos.length; i++) {
    const nomeArquivo = arquivos[i];
    const caminhoAbs = path.resolve(pastaCarrossel, nomeArquivo);
    try {
      const result = await imgbbUploader({
        apiKey: IMGBB_API_KEY,
        imagePath: caminhoAbs,
        expiration: IMGBB_EXPIRATION
      });
      const urlPublica = result.url;
      urls.push(urlPublica);
      stats.uploads_ok++;
      const labelPlataforma = plataforma === 'instagram' ? 'IG' : 'LI';
      console.log('  ✓ Upload ' + labelPlataforma + ' slide ' + (i + 1) + ' OK: ' + urlPublica);
    } catch (err) {
      stats.uploads_fail++;
      const labelPlataforma = plataforma === 'instagram' ? 'IG' : 'LI';
      console.error('  ✗ Upload ' + labelPlataforma + ' slide ' + (i + 1) + ' FALHOU (' + nomeArquivo + '): ' + err.message);
    }
  }
  return urls;
}

// =====================================================
// ZERNIO — CRIAR POST AGENDADO
// =====================================================

async function criarPostZernio(content, scheduledFor, accountId, platform, mediaUrls, modoPublicacao) {
  const payload = {
    content: content,
    platforms: [{ platform: platform, accountId: accountId }],
    mediaItems: mediaUrls.map(url => ({ type: 'image', url: url }))
  };
  if (modoPublicacao === 'now') {
    payload.publishNow = true;
  } else {
    payload.scheduledFor = scheduledFor;
    payload.timezone = TIMEZONE;
  }

  const headers = {
    'Authorization': 'Bearer ' + ZERNIO_API_KEY,
    'Content-Type': 'application/json'
  };

  const response = await axios.post(ZERNIO_API + '/posts', payload, {
    headers: headers,
    maxContentLength: Infinity,
    maxBodyLength: Infinity
  });
  return response.data;
}

// =====================================================
// PROCESSA UM CARROSSEL (4 OPS: upload IG, upload LI, post IG, post LI)
// =====================================================

async function processarCarrossel(carrossel, pastaPosts, scheduledFor, modoPublicacao) {
  const slug = carrossel.slug;
  const pastaCarrossel = path.join(pastaPosts, slug);

  console.log('\n=== Carrossel ' + carrossel.numero + ' (' + carrossel.hora + 'h) — ' + slug + ' [modo: ' + modoPublicacao + '] ===');

  if (!fs.existsSync(pastaCarrossel)) {
    console.error('  ! pasta nao encontrada: ' + pastaCarrossel + ' — pulando carrossel.');
    stats.posts_fail += 2;
    return;
  }

  // 1) Upload IG
  console.log('Uploads Instagram (5 slides) ->');
  let urlsIG = [];
  try {
    urlsIG = await uploadCarrosselImages(pastaCarrossel, 'instagram');
  } catch (err) {
    console.error('  ✗ Erro geral nos uploads Instagram: ' + err.message);
  }

  // 2) Upload LI
  console.log('Uploads LinkedIn (5 slides) ->');
  let urlsLI = [];
  try {
    urlsLI = await uploadCarrosselImages(pastaCarrossel, 'linkedin');
  } catch (err) {
    console.error('  ✗ Erro geral nos uploads LinkedIn: ' + err.message);
  }

  if (modoPublicacao === 'now') {
    console.log('Publicando AGORA (publishNow)');
  } else {
    console.log('Agendado para: ' + scheduledFor + ' (' + TIMEZONE + ')');
  }

  // 3) Post IG
  if (urlsIG.length > 0) {
    try {
      const post = await criarPostZernio(carrossel.legendaIG, scheduledFor, IG_ACCOUNT, 'instagram', urlsIG, modoPublicacao);
      const idPost = post._id || post.id || 'OK';
      stats.posts_ok++;
      console.log('  ✓ Post Instagram criado: ' + idPost);
    } catch (err) {
      stats.posts_fail++;
      console.error('  ✗ Post Instagram FALHOU: ' + err.message);
      if (err.response) {
        console.error('     status=' + err.response.status + ' data=' + JSON.stringify(err.response.data));
      }
    }
  } else {
    stats.posts_fail++;
    console.error('  ✗ Post Instagram pulado: nenhuma URL disponivel.');
  }

  // 4) Post LI
  if (urlsLI.length > 0) {
    try {
      const post = await criarPostZernio(carrossel.legendaLI, scheduledFor, LI_ACCOUNT, 'linkedin', urlsLI, modoPublicacao);
      const idPost = post._id || post.id || 'OK';
      stats.posts_ok++;
      console.log('  ✓ Post LinkedIn criado: ' + idPost);
    } catch (err) {
      stats.posts_fail++;
      console.error('  ✗ Post LinkedIn FALHOU: ' + err.message);
      if (err.response) {
        console.error('     status=' + err.response.status + ' data=' + JSON.stringify(err.response.data));
      }
    }
  } else {
    stats.posts_fail++;
    console.error('  ✗ Post LinkedIn pulado: nenhuma URL disponivel.');
  }
}

// =====================================================
// MAIN
// =====================================================

async function main() {
  const hoje = dataHojeBRT();
  const amanha = dataAmanhaBRT();

  const pastaPosts = path.join('posts', hoje);
  const legendasPath = path.join(pastaPosts, 'legendas_HOJE.md');

  console.log('Hoje (BRT):       ' + hoje);
  console.log('Agendar para:     ' + amanha + ' (BRT)');
  console.log('Pasta de posts:   ' + pastaPosts);
  console.log('Legendas:         ' + legendasPath);

  if (!fs.existsSync(pastaPosts)) {
    console.error('ERRO: pasta nao encontrada: ' + pastaPosts);
    process.exit(1);
  }
  if (!fs.existsSync(legendasPath)) {
    console.error('ERRO: arquivo de legendas nao encontrado: ' + legendasPath);
    process.exit(1);
  }

  let carrosseis = [];
  try {
    carrosseis = parseLegendas(legendasPath);
  } catch (err) {
    console.error('ERRO ao parsear legendas: ' + err.message);
    process.exit(1);
  }

  if (carrosseis.length === 0) {
    console.error('ERRO: nenhum carrossel encontrado em ' + legendasPath + ' (verifique o formato "## Carrossel N (Xh) - slug").');
    process.exit(1);
  }

  console.log('\nCarrosseis detectados: ' + carrosseis.length);
  carrosseis.forEach(c => {
    console.log('  - #' + c.numero + ' [' + c.hora + 'h] ' + c.slug);
  });

  for (let i = 0; i < carrosseis.length; i++) {
    const c = carrosseis[i];
    const modo = (i === 0) ? 'schedule' : 'now';
    const scheduledFor = montarScheduledFor(amanha, 9);
    try {
      await processarCarrossel(c, pastaPosts, scheduledFor, modo);
    } catch (err) {
      console.error('  ✗ Erro inesperado processando carrossel ' + c.slug + ': ' + err.message);
    }
  }

  // Resumo final
  console.log('\n========== RESUMO ==========');
  console.log('Uploads ImgBB: ' + stats.uploads_ok + ' OK / ' + stats.uploads_fail + ' falharam');
  console.log('Posts Zernio:  ' + stats.posts_ok + ' agendados com sucesso, ' + stats.posts_fail + ' falharam');
  console.log('============================');

  // Exit code reflete sucesso parcial
  if (stats.posts_fail > 0 && stats.posts_ok === 0) {
    process.exit(1);
  }
}

main().catch(err => {
  console.error('ERRO FATAL: ' + err.message);
  if (err.response) {
    console.error('Status: ' + err.response.status);
    console.error('Resposta: ' + JSON.stringify(err.response.data, null, 2));
  }
  process.exit(1);
});
