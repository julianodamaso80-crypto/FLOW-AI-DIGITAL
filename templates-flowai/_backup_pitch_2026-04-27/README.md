# Sistema de Posts FlowAI — HTML/CSS + Puppeteer

Sistema profissional pra gerar posts de Instagram e LinkedIn com identidade FlowAI travada. Zero achismo, zero template Canva, controle pixel a pixel.

## INSTALAÇÃO (uma vez só)

### 1. Estrutura de pastas

Cria essa estrutura no projeto FLOW AI DIGITAL:

```
FLOW AI DIGITAL/
├── templates-flowai/
│   ├── slide-1-capa.html
│   ├── slide-2-dado.html
│   ├── slide-3-dor.html
│   ├── slide-4-solucao.html
│   ├── slide-5-cta.html
│   ├── gerar-posts.js
│   ├── dados-exemplo.json
│   └── package.json
└── posts/
    └── (posts gerados vão pra cá)
```

### 2. Cria o package.json

Dentro de `templates-flowai/`, cria arquivo `package.json` com:

```json
{
  "name": "flowai-posts",
  "version": "1.0.0",
  "scripts": {
    "gerar": "node gerar-posts.js dados.json"
  },
  "dependencies": {
    "puppeteer": "^21.0.0"
  }
}
```

### 3. Instala Puppeteer

No PowerShell, dentro da pasta templates-flowai:

```
cd "C:\Users\damas\Documents\PROJETOS\FLOW AI DIGITAL\templates-flowai"
npm install
```

Aguarda baixar (~5 min na primeira vez).

### 4. Teste manual

Renomeia `dados-exemplo.json` pra `dados.json` e roda:

```
node gerar-posts.js
```

Vai gerar 10 JPGs (5 slides × 2 formatos) em `posts/2026-04-25/`.

Abre os arquivos pra ver se ficou bom. Se ficou, segue. Se quiser ajustar visual, edita os HTMLs.

## USO DIÁRIO (automático via Cowork)

### Atualiza a tarefa "Arte_canva_diaria" pra essa nova versão:

**Renomeia pra:** `Posts_diarios_html`

**Novo prompt:**

```
Leia o arquivo mais recente em C:\Users\damas\Documents\PROJETOS\FLOW AI DIGITAL\NOTICIAS DE IA\

Escolha a notícia de maior impacto pra empresário brasileiro (R$100K-2M/mês de faturamento).

Crie um arquivo dados.json em C:\Users\damas\Documents\PROJETOS\FLOW AI DIGITAL\templates-flowai\dados.json com a estrutura abaixo, preenchendo cada variável com conteúdo da notícia escolhida.

ESTRUTURA OBRIGATÓRIA do dados.json:

{
  "LABEL_CAPA": "[2-3 palavras categoria, maiúsculo, ex: DADO DA SEMANA]",
  "HEADLINE_CAPA": "[título impactante até 12 palavras, pode usar <span class='highlight'>palavra</span> pra destacar 1-2 palavras em terracota]",
  "SUBTITULO_CAPA": "[fonte da notícia + ano]",

  "LABEL_SLIDE2": "O DADO",
  "EYEBROW_SLIDE2": "[contexto do dado, 1 linha]",
  "NUMERO_DESTAQUE": "[o número/dado mais forte da notícia, ex: 88% ou US$40bi]",
  "CONTEXTO_NUMERO": "[explicação do número em 1-2 linhas, sem técnico]",
  "FONTE_DADO": "[nome curto da fonte, ex: Stanford HAI 2026]",

  "LABEL_SLIDE3": "A REALIDADE",
  "PERGUNTA_DOR": "[pergunta provocadora pro empresário, pode usar <span class='em'>palavra</span> pra italic+terracota]",
  "DOR_1": "[1ª dor concreta de processo - sem follow-up, lead que some, etc]",
  "DOR_2": "[2ª dor concreta]",
  "DOR_3": "[3ª dor concreta]",

  "LABEL_SLIDE4": "A SOLUÇÃO",
  "HEADLINE_SOLUCAO": "[como a FlowAI resolve, pode usar <span class='em'>palavra</span>]",
  "CARD1_TITULO": "Atendimento",
  "CARD1_DESC": "[1 linha sobre o squad de atendimento]",
  "CARD2_TITULO": "Vendas",
  "CARD2_DESC": "[1 linha sobre o squad de vendas]",
  "CARD3_TITULO": "Tráfego",
  "CARD3_DESC": "[1 linha sobre o squad de tráfego]",
  "CARD4_TITULO": "Dashboard",
  "CARD4_DESC": "[1 linha sobre o squad de dados]",

  "CTA_KICKER": "[2-4 palavras urgência maiúsculo, ex: ENQUANTO VOCÊ LÊ ISSO]",
  "HEADLINE_CTA": "[gancho final que conecta dado+dor+solução, pode usar <span class='em'>palavra</span>]",
  "SUBTITLE_CTA": "Em 30 minutos a gente desenha o processo da sua empresa. Você sai com plano de ação gratuito mesmo se não fechar."
}

REGRAS DE COPY:
- Linguagem de dono de empresa, não marketeiro
- ZERO jargão técnico (sem CAC, LTV, CRM no texto)
- ZERO superlativo vazio (sem "revolucionário", "transformador")
- ZERO emoji
- Números reais, não inventar
- Português correto, sem erro de acentuação

Depois de criar dados.json, execute o comando:
cd "C:\Users\damas\Documents\PROJETOS\FLOW AI DIGITAL\templates-flowai" ; node gerar-posts.js

Os posts vão ser salvos em posts/[data]/

Me devolva:
1. O caminho da pasta gerada
2. Lista dos 10 arquivos JPG criados
3. Legenda pronta pra LinkedIn (300-400 caracteres, tom de empresário)
4. Legenda pronta pra Instagram (200-300 caracteres + 3-5 hashtags)
```

**Frequência:** dias úteis às 9h
**Pasta:** C:\Users\damas\Documents\PROJETOS\FLOW AI DIGITAL\templates-flowai
**Conectores:** nenhum (não precisa Canva)

## FLUXO COMPLETO DIÁRIO

```
8h  - Cacador_noticias_ia pesquisa notícia (já roda)
9h  - Posts_diarios_html lê notícia, preenche dados.json, roda script
9h05 - 10 JPGs prontos em posts/[data]/
       (5 slides Instagram + 5 slides LinkedIn)
9h10 - Você abre, revisa, posta no Zernio
```

## PERSONALIZAÇÃO

Quer mudar cor, fonte, layout? Edita os arquivos HTML em `templates-flowai/`. Cada slide é independente. Roda `node gerar-posts.js` pra ver o resultado em segundos.

## NOTAS

- Resolução: gera em 2x (deviceScaleFactor 2) — qualidade Retina
- Instagram: 1080×1350 (4:5 — ideal pra feed)
- LinkedIn: 1200×1500 (mesma proporção, resolução maior pra parecer mais nítido)
- Fontes: Noto Serif (display) + Noto Sans (corpo) via Google Fonts
- Identidade FlowAI 100% travada — nunca varia entre posts
