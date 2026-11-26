const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const FORMATOS = {
  instagram: { width: 1080, height: 1350 },
  linkedin: { width: 1200, height: 1500 }
};
const TEMPLATES = [
  { arquivo: 'slide-1-gancho.html', nome: 'slide-1-gancho' },
  { arquivo: 'slide-2-contexto.html', nome: 'slide-2-contexto' },
  { arquivo: 'slide-3-provocacao.html', nome: 'slide-3-provocacao' },
  { arquivo: 'slide-4-contraintuitivo.html', nome: 'slide-4-contraintuitivo' },
  { arquivo: 'slide-5-pergunta.html', nome: 'slide-5-pergunta' }
];
async function renderizarCarrossel(browser, dadosCarrossel, slug, dataHoje) {
  const outDir = path.join('posts', dataHoje, slug);
  fs.mkdirSync(outDir, { recursive: true });
  for (const template of TEMPLATES) {
    let html = fs.readFileSync(template.arquivo, 'utf-8');
    Object.keys(dadosCarrossel).forEach(key => {
      const re = new RegExp('{{' + key + '}}', 'g');
      html = html.replace(re, dadosCarrossel[key] || '');
    });
    for (const formato of Object.keys(FORMATOS)) {
      const config = FORMATOS[formato];
      const page = await browser.newPage();
      await page.setViewport({
        width: config.width,
        height: config.height,
        deviceScaleFactor: 2
      });
      await page.setContent(html, { waitUntil: 'networkidle0' });
      await page.evaluate(() => document.fonts.ready);
      const fileName = template.nome + '-' + formato + '.jpg';
      const filePath = path.join(outDir, fileName);
      await page.screenshot({
        path: filePath,
        type: 'jpeg',
        quality: 95
      });
      console.log('OK ' + slug + '/' + fileName);
      await page.close();
    }
  }
}
async function gerar() {
  const dadosPath = process.argv[2] || 'dados.json';
  if (!fs.existsSync(dadosPath)) {
    console.error('Arquivo ' + dadosPath + ' nao encontrado');
    process.exit(1);
  }
  const dados = JSON.parse(fs.readFileSync(dadosPath, 'utf-8'));
  const dataHoje = new Date().toISOString().split('T')[0];
  if (!Array.isArray(dados.carrosseis)) {
    console.error('Estrutura invalida: dados.json deve ter campo "carrosseis" como array');
    process.exit(1);
  }
  console.log('Gerando ' + dados.carrosseis.length + ' carrosseis FlowAI...');
  const browser = await puppeteer.launch({ headless: 'new' });
  for (let i = 0; i < dados.carrosseis.length; i++) {
    const carrossel = dados.carrosseis[i];
    const slug = carrossel.SLUG || ('carrossel-' + (i + 1));
    console.log('\n=== ' + slug + ' ===');
    await renderizarCarrossel(browser, carrossel, slug, dataHoje);
  }
  await browser.close();
  console.log('\nTodos os posts salvos em: posts/' + dataHoje + '/');
}
gerar().catch(err => {
  console.error('Erro: ' + err.message);
  process.exit(1);
});
