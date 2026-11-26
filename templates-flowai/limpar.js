const fs = require('fs');
const path = require('path');

const PASTA_POSTS = 'posts';
const DIAS_RETENCAO = 7;

function limpar() {
  if (!fs.existsSync(PASTA_POSTS)) {
    console.log('Pasta posts/ nao existe, nada a limpar.');
    return;
  }

  const hoje = new Date();
  const limite = new Date(hoje.getTime() - DIAS_RETENCAO * 24 * 60 * 60 * 1000);

  const pastas = fs.readdirSync(PASTA_POSTS)
    .filter(item => {
      const fullPath = path.join(PASTA_POSTS, item);
      return fs.statSync(fullPath).isDirectory();
    });

  let removidas = 0;
  let mantidas = 0;

  for (const pasta of pastas) {
    const dataPasta = new Date(pasta + 'T00:00:00');

    if (isNaN(dataPasta.getTime())) {
      console.log('Pasta com nome nao reconhecido, ignorando: ' + pasta);
      continue;
    }

    if (dataPasta < limite) {
      const fullPath = path.join(PASTA_POSTS, pasta);
      fs.rmSync(fullPath, { recursive: true, force: true });
      console.log('REMOVIDA: ' + pasta);
      removidas++;
    } else {
      console.log('Mantida: ' + pasta);
      mantidas++;
    }
  }

  console.log('\nResumo: ' + removidas + ' removidas, ' + mantidas + ' mantidas.');
}

limpar();