# AUDITORIA-ANTES — Site FlowAI Digital (site-v7)

**Data da auditoria:** 29/07/2026
**Auditado por:** Claude (Cowork) — redesign premium FlowAI
**Fonte:** pasta local `FLOW-AI-DIGITAL/` (C:\Users\damas\Documents\PROJETOS\FLOW AI DIGITAL) + site em produção https://flowaidigital.com.br/

---

## 1. Stack e infraestrutura

| Item | Situação atual |
|---|---|
| Frontend | Site estático de página única: `site-v7/index.html` (89,7 KB), `css/styles.css` (45 KB), `js/main.js` (27,1 KB) |
| Framework | Nenhum — HTML/CSS/JS puro. GSAP 3.12.5 + ScrollTrigger + Lenis 1.1.18 via CDN (jsdelivr) |
| Backend | `api/server.js` — Express (Node 20) na porta 3001, proxied pelo nginx em `/api/` |
| Função do backend | Gerador de diagnóstico SEO em PDF: scraping do site do lead, DataForSEO (on-page, SERP, concorrentes), resumo por IA, PDF via puppeteer-core/Chromium. Endpoints: `POST /api/diagnostico`, `GET /api/health`, `GET /api/reports/*` |
| Servidor web | nginx (alpine) com gzip, cache 30d p/ estáticos, SPA fallback, proxy `/api/` → 127.0.0.1:3001, `/health` |
| Container | `Dockerfile` único: node:20-alpine + nginx + chromium; `start.sh` sobe API e nginx juntos |
| Hospedagem | EasyPanel em VPS (31.97.30.227) |
| Deploy | GitHub Actions (`.github/workflows/deploy.yml`): push na `main` → `curl` no webhook de deploy do EasyPanel. **Atenção: a URL do webhook de deploy está exposta em texto claro no workflow (http, com token na URL).** |
| Repositório | https://github.com/julianodamaso80-crypto/FLOW-AI-DIGITAL.git — branch `main` |
| Variáveis de ambiente | `.env` na raiz do projeto (não versionado); em produção via EasyPanel. Consumido pela API (DataForSEO, IA) |

## 2. Estrutura de rotas/páginas

Site de **uma única página** com âncoras (não há páginas de serviço, blog, sobre, contato, política de privacidade ou termos de uso):

`#inicio`, `#squads`, `#problema`, `#tracking`, `#solucao`, `#comparativo`, `#agentes-conversam`, `#como-funciona`, `#call-gratuita`, `#pra-quem`, `#depoimentos`, `#faq`, `#cta-final`

- `sitemap.xml`: apenas a home.
- `robots.txt`: allow all + sitemap.
- Página 404: inexistente (SPA fallback devolve a home).
- Política de Privacidade / Termos de Uso: **inexistentes** (grave: o quiz coleta dados pessoais).

## 3. Formulários e quiz existentes

- Modal de diagnóstico (`.diag-modal`) com campos: **empresa, telefone, e-mail, site, instagram** (todos obrigatórios).
- Envia `POST /api/diagnostico` → gera PDF com score 0–100 → oferece link do PDF + link de WhatsApp.
- Sem consentimento LGPD, sem checkbox, sem link de política de privacidade, sem honeypot/rate-limit no frontend.
- O “score de 100 pontos” do PDF é calculado por regras reais (title, meta, H1, HTTPS, DataForSEO, SERP) — metodologia existe, mas não é explicada ao usuário.

## 4. WhatsApp e telefones

- **Número antigo `5521980214882`: 16 ocorrências** em `site-v7/index.html`, todas em links `https://api.whatsapp.com/send/?phone=5521980214882&text=Olá, quero agendar a call de diagnóstico gratuito da FlowAI…`
- Nenhuma ocorrência do número antigo em `main.js` ou `api/server.js`.
- Número novo `5521992208062`: ainda não presente em lugar nenhum.
- Botão flutuante de WhatsApp: não existe.

## 5. Analytics, pixels e eventos

- **Não há** Google Tag Manager, GA4, Meta Pixel, CAPI, eventos de conversão, UTM capture ou cookies de rastreamento. Nada a preservar; tudo a criar (quando o dono fornecer os IDs reais — ver CONTEUDO-PENDENTE.md).
- Não há banner de cookies/consentimento.

## 6. SEO atual

- Title: “FlowAI Digital — 129 Agentes de IA na Sua Operação Comercial”.
- Meta description, keywords, canonical, Open Graph e Twitter Cards presentes (home apenas). **Sem imagem OG** (og:image ausente).
- 1 bloco JSON-LD: Organization + Service — ambos afirmam “129 agentes / 12 squads” (não comprovado).
- H1 único no hero; H2 por seção; conteúdo todo em HTML real (ponto positivo).
- Fontes: Noto Serif + Noto Sans via Google Fonts (divergente do manual da marca, que define **Inter**).
- Tema visual atual: claro/creme `#F5EFE6` com serifa — **divergente do manual** (dark-first, Inter, laranja #FF6A00).

## 7. Peso e performance

- `assets/hero-bg.mp4`: **20,8 MB**, `autoplay preload="auto"` no hero — principal gargalo de performance móvel.
- GSAP + ScrollTrigger + Lenis via CDN (~90 KB gzip somados).
- Logos PNG (159 KB + 69 KB) exibidos a 90–176 px de altura (sem srcset/AVIF/WebP).
- Google Fonts com 2 famílias / 5 pesos.
- Lighthouse baseline: a medir na fase de testes (registrado no RELATORIO-FINAL.md).

## 8. Afirmações sem comprovação encontradas (a remover/substituir)

| Afirmação | Onde | Ação |
|---|---|---|
| “129 agentes de IA” | title, metas, JSON-LD, H2, corpo (22 ocorrências) | Remover — sem comprovação |
| “12 squads” | metas, corpo (6) | Remover |
| “Resposta em 5 minutos” | corpo (4) | Remover ou validar com o dono |
| “7 follow-ups automáticos” / “80% dos leads morrem sem segunda resposta” | corpo | Reescrever qualitativamente |
| “Operação 24/7” | corpo (11) | Manter apenas se aplicável a automações reais |
| Chats simulados de agentes com valores (“CPA R$ 28”, “faturou R$ 180k”, “Venda fechada R$ 12k”) | seção agentes-conversam | Remover ou marcar claramente como demonstração |
| 4 depoimentos (Rafael Monteiro, Bruno Carvalho, Patrícia Almeida, Thiago Ribeiro) com fotos de **randomuser.me** | seção depoimentos | **Remover integralmente** — depoimentos e fotos fictícios |
| “Empresários que pararam de perder receita” | H2 depoimentos | Remover junto |
| Comparativo “Agência tradicional vs. Agência de IA” com percentuais | seção comparativo | Reescrever sem números inventados |

## 9. Console, rede e links

- Scripts externos: 3 CDNs (jsdelivr) + Google Fonts + randomuser.me (4 imagens de terceiros em produção).
- Links quebrados: nenhum interno (site de âncoras); riscos: imagens randomuser.me fora do controle.
- Erros de console/baseline de rede: a registrar na fase de testes com navegador real.

## 10. O que será preservado

- Backend `api/` completo (gerador de diagnóstico PDF) e proxy nginx `/api/` — intocados.
- Fluxo de deploy EasyPanel (mesmo Dockerfile pattern), repositório e branch `main` de produção.
- `site-v7/` permanece íntegro no repositório como versão de produção até a aprovação do go-live.
- Logos oficiais (`assets/logo/*`) e favicon.

## 11. Decisões do proprietário registradas nesta sessão

1. Código-fonte: pasta local conectada (confirmado).
2. Leads do quiz: **sem salvamento em backend por enquanto — direto para o WhatsApp** `5521992208062` (decisão expressa do proprietário em 29/07/2026, alterando a especificação original do briefing).
3. Stack do novo site: **Next.js** (static export para manter o deploy nginx/Docker atual).
4. Publicação: mesma hospedagem (EasyPanel/VPS).
