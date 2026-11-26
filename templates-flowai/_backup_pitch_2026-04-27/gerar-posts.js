const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const FORMATOS = {
  instagram: { width: 1080, height: 1350 },
  linkedin: { width: 1200, height: 1500 }
};

const TEMPLATES = [
  'slide-1-capa.html',
  'slide-2-dado.html',
  'slide-3-dor.html',
  'slide-4-solucao.html',
  'slide-5-cta.html'
];

async function gerar() {
  const dadosPath = process.argv[2] || 'dados.json';
  if (!fs.existsSync(dadosPath)) {
    console.error('Arquivo dados.json nao encontrado');
    process.exit(1);
  }

  const dados = JSON.parse(fs.readFileSync(dadosPath, 'utf-8'));
  const dataHoje = new Date().toISOString().split('T')[0];
  const outDir = path.join('posts', dataHoje);
  fs.mkdirSync(outDir, { recursive: true });

  console.log('Gerando posts FlowAI...');

  const browser = await puppeteer.launch({ headless: 'new' });

  for (const template of TEMPLATES) {
    const slideName = template.replace('.html', '');
    let html = fs.readFileSync(template, 'utf-8');

    Object.keys(dados).forEach(key => {
      const re = new RegExp('{{' + key + '}}', 'g');
      html = html.replace(re, dados[key] || '');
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

      const fileName = slideName + '-' + formato + '.jpg';
      const filePath = path.join(outDir, fileName);

      await page.screenshot({
        path: filePath,
        type: 'jpeg',
        quality: 95
      });

      console.log('OK ' + fileName);
      await page.close();
    }
  }

  await browser.close();
  console.log('Posts salvos em: ' + outDir);
}

gerar().catch(err => {
  console.error('Erro: ' + err.message);
  process.exit(1);
});