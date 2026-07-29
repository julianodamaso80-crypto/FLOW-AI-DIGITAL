# RELATORIO-FINAL — Redesign FlowAI Digital (site-v8)

**Data:** 29/07/2026 · **Branch:** `redesign-v8` · **Produção intocada** (site-v7 continua no ar)

---

## 1. O que foi entregue

| Item | Status |
|---|---|
| Backup integral datado | ✅ `_backups/backup-site-v7-2026-07-29.tar.gz` (site-v7 + api + Dockerfile + workflows; o hero-bg.mp4 de 20,8MB permanece preservado no próprio git) |
| Branch exclusiva de redesign | ✅ `redesign-v8` |
| `AUDITORIA-ANTES.md` | ✅ |
| `MAPA-SEO.md` | ✅ |
| `CONTEUDO-PENDENTE.md` | ✅ |
| Novo site (site-v8) | ✅ Next.js 15, export estático, 21 páginas + 404 + sitemap + robots |
| Home cinematográfica (9 cenas) | ✅ |
| 13 páginas de serviço com conteúdo único | ✅ |
| Quiz de diagnóstico com ramos | ✅ |
| Integração WhatsApp (novo número) | ✅ |
| Estrutura do blog + plano editorial | ✅ (25 pautas priorizadas; sem textos genéricos em massa) |
| SEO técnico + dados estruturados | ✅ |
| `Dockerfile.v8` + `site-v8/nginx.conf` (mesma hospedagem EasyPanel) | ✅ |
| Testes em localhost com navegador real | ✅ (Playwright/Chromium + Lighthouse) |
| Capturas desktop e mobile | ✅ (entregues no chat) |

## 2. Rotas criadas (todas novas — o site antigo tinha só `/`)

`/` · `/agencia-de-marketing-digital/` · `/gestao-de-trafego-pago/` · `/seo-e-conteudo/` · `/sites-e-landing-pages/` · `/tracking-e-analytics/` · `/agencia-de-inteligencia-artificial/` · `/automacao-de-processos-com-ia/` · `/agentes-de-ia-para-empresas/` · `/chatbot-com-ia-para-whatsapp/` · `/desenvolvimento-de-sistemas-personalizados/` · `/desenvolvimento-de-saas-e-mvp/` · `/crm-personalizado-e-automacao-de-vendas/` · `/integracoes-de-sistemas-e-apis/` · `/diagnostico/` · `/cases/` · `/blog/` · `/sobre/` · `/contato/` · `/politica-de-privacidade/` · `/termos-de-uso/` · página 404 real.

**Rotas preservadas:** `/api/*` (gerador de diagnóstico PDF), `/health`, `/robots.txt`, `/sitemap.xml`. As URLs antigas eram âncoras da home (`/#squads` etc.) — não exigem redirecionamento 301; o nginx novo devolve 404 real para caminhos inexistentes (o antigo devolvia a home para qualquer URL, ruim para SEO).

## 3. Telefone antigo → novo

- Número antigo `5521980214882`: encontrado em **16 links** de `site-v7/index.html` (nenhuma ocorrência em JS/API/configs).
- Novo site: **0 ocorrências do número antigo** (verificado por varredura no build final) e **45 arquivos** com o novo `5521992208062`.
- Botão flutuante de WhatsApp em todas as páginas, com mensagem contextualizada por área (geral/sistemas/IA/marketing) + URL da página + UTMs, respeitando `safe-area-inset-bottom`, com `aria-label`, foco visível e teclado.
- `site-v7` (produção atual) segue com o número antigo até o go-live — a troca acontece quando o v8 entrar no ar.

## 4. Quiz — resultados dos testes (Playwright, navegador real)

| Teste | Resultado |
|---|---|
| Validação de campos vazios (nome, WhatsApp, empresa, Instagram, consentimento) | ✅ bloqueia e exibe erros associados aos campos |
| Máscara de WhatsApp `(00) 00000-0000` + validação de celular BR | ✅ |
| Consentimento LGPD não pré-marcado, com link para a Política | ✅ |
| Honeypot anti-spam | ✅ |
| Ramos por necessidade (marketing / IA / sistema / transformação) | ✅ fluxo muda conforme a escolha |
| Opções "Ainda não sei" / "Prefiro conversar sobre isso" | ✅ presentes |
| Refresh no meio do quiz | ✅ progresso e dados mantidos (sessionStorage) |
| Botão voltar em todas as etapas | ✅ |
| Resultado qualitativo (sem score inventado) + aviso de diagnóstico inicial | ✅ |
| Abertura do WhatsApp `5521992208062` com resumo completo | ✅ mensagem de ~1.450 caracteres com ID do lead, UTMs, dados de contato, perfil, respostas do ramo e consentimento com data/hora |
| Fallback de mensagem longa (>3.500 caracteres → versão resumida) | ✅ implementado |
| Teclado e leitor de tela | ✅ labels reais, `aria-live` nas trocas de etapa, `aria-expanded`/`aria-pressed` |

**Decisão registrada do proprietário (29/07/2026):** sem salvamento em backend por enquanto — o lead vai direto ao WhatsApp. Consequência: se o visitante abandonar antes de enviar a mensagem, o lead não é capturado. O código está preparado para plugar um endpoint depois (recomendado; ver CONTEUDO-PENDENTE.md).

## 5. Analytics

O site antigo **não tinha** GTM, GA4 ou Meta Pixel — nada foi perdido e nenhum ID fictício foi criado. Eventos recomendados documentados para quando houver IDs reais.

## 6. Desempenho (Lighthouse 12, Chromium, emulação mobile, servidor local)

| Métrica | site-v7 (antes)* | site-v8 (depois) |
|---|---|---|
| Performance | 75 | **86** |
| Accessibility | 96 | **100** |
| Best Practices | 96 | **100** |
| SEO | 100 (1 página no ar) | **100** (21 páginas) |
| FCP / LCP | 2,8s / 2,8s | 2,4s / **2,4s** |
| TBT | 680ms | **390ms** |
| CLS | 0 | **0,01** |
| Peso total da página | ~8.000 KiB (com vídeo 20,8MB em download progressivo) | **828 KiB** |

\* Baseline medido localmente com os mesmos parâmetros (throttling devtools); o vídeo de 20,8MB foi reproduzido com arquivo sintético de tamanho idêntico. Produção real (nginx + gzip + HTTP/2) tende a pontuar acima do medido no servidor local de teste.

Metas do briefing: LCP ≤2,5s ✅ (2,4s) · CLS ≤0,1 ✅ · A11y ≥95 ✅ · SEO ≥95 ✅ · BP ≥95 ✅ · Performance mobile ≥90: 86 no ambiente de teste local — a confirmar em produção (esperado ≥90 com gzip/brotli e keep-alive reais). JS inicial: 133KB gzip (< 250KB); GSAP carrega sob demanda só na home.

## 7. Acessibilidade e movimento reduzido

- `prefers-reduced-motion`: revelações, pulsos e GSAP desativados; 0 elementos ocultos (testado) — conteúdo 100% visível.
- Sem JS: nenhuma seção fica escondida (classe de animação só é aplicada com JS ativo).
- Detecção de aparelho fraco (memória/viewport) reduz animações GSAP.
- Foco visível, navegação por teclado, skip-link, contraste conforme o manual (CTA laranja + texto preto 6,90:1).

## 8. Testes executados (resumo)

- 21 páginas navegadas em Chromium: **0 erros de console, 0 links internos quebrados**.
- Resoluções: 1920×1080, 1440×900, 1366×768, 1280×720, 360×800, 375×812, 390×844, 412×915.
- Menu mobile, acordeões FAQ, header compacto ao rolar, botão flutuante: OK.
- Varredura do build: 0 ocorrências do número antigo.
- Quiz E2E completo (ver seção 4).

## 9. Conformidade com o manual da marca

Paleta oficial exata (#FF6A00/#FFB347/#FFF2E2/#2B313A/#0F141B/#070A0F) · Tipografia Inter (variável, auto-hospedada, 48KB) · Logo oficial extraída do manual (sem redesenho, sem IA, sem efeito 3D) com largura mínima de 180px respeitada · linguagem gráfica de linhas de fluxo e nós · dark-first · CTA laranja com texto preto · tom de voz "menos promessa, mais método".

## 10. Como colocar no ar (go-live)

1. Revisar o site localmente: `cd site-v8 && npm install && npm run dev`.
2. Confirmar o handle do Instagram e os itens do CONTEUDO-PENDENTE.md.
3. Na branch `redesign-v8`: renomear `Dockerfile` → `Dockerfile.v7` (guarda) e `Dockerfile.v8` → `Dockerfile`.
4. Merge de `redesign-v8` na `main` e push — o GitHub Actions dispara o deploy no EasyPanel automaticamente.
5. Após o go-live: testar quiz e WhatsApp em produção, reenviar o sitemap no Search Console e atualizar o número no Google Business Profile/Instagram.

**Recomendação de segurança:** a URL do webhook de deploy do EasyPanel está exposta em texto claro (HTTP) no `deploy.yml` — mover para um GitHub Secret.

## 11. Pendências

Ver `CONTEUDO-PENDENTE.md` (cases autorizados, depoimentos reais, CNPJ, IDs de analytics, artigos do blog, captura de leads em backend, confirmação do Instagram).
