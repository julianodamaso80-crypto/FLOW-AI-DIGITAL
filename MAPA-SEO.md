# MAPA-SEO — FlowAI Digital (site-v8)

**Data:** 29/07/2026 · **Domínio:** https://flowaidigital.com.br

> Validação recomendada antes de expandir conteúdo: Google Search Console (após o go-live), Keyword Planner, Trends, análise de concorrentes e conversas reais com clientes. Este mapa parte dos grupos definidos no briefing e do vocabulário do manual da marca.

## Regras aplicadas

- Uma intenção principal por página; sinônimos trabalhados dentro da mesma página (ex.: "software sob medida" vive dentro de `/desenvolvimento-de-sistemas-personalizados/`).
- Nenhuma página local artificial criada (sem "agência de IA em Niterói" etc.). SEO local limitado à verdade confirmada: sede no Rio de Janeiro, atendimento Brasil.
- Conteúdo 100% no HTML (nenhum texto essencial em canvas/JS).
- Nenhuma promessa de posição no Google.

## Páginas e intenções

| URL | Palavra principal | Secundárias | Intenção | H1 | CTA principal | Status | Risco de canibalização |
|---|---|---|---|---|---|---|---|
| `/` | FlowAI Digital | marketing com IA, sistemas sob medida | Navegacional/institucional | Marketing, inteligência artificial e sistemas sob medida… | Diagnóstico | ✅ publicada | — |
| `/agencia-de-marketing-digital/` | agência de marketing digital | agência de marketing digital completa, marketing para empresas | Comercial | Agência de marketing digital completa, conectada ao seu comercial | Diagnóstico | ✅ | Baixo — tráfego/SEO têm páginas próprias com intenção distinta |
| `/gestao-de-trafego-pago/` | gestão de tráfego pago | Meta Ads, Google Ads, agência de performance | Comercial | Gestão de tráfego pago orientada a venda… | Diagnóstico | ✅ | Baixo |
| `/seo-e-conteudo/` | agência de SEO | SEO e conteúdo, GEO, visibilidade em IA | Comercial | SEO e conteúdo para ser encontrado no Google — e nas respostas de IA | Diagnóstico | ✅ | Baixo |
| `/sites-e-landing-pages/` | criação de sites profissionais | criação de landing pages, landing page de alta conversão | Comercial | Sites e landing pages construídos para converter | Diagnóstico | ✅ | Baixo |
| `/tracking-e-analytics/` | tracking de campanhas | atribuição de marketing, dashboard comercial, analytics | Comercial | Tracking e analytics: saiba de onde vêm suas vendas | Diagnóstico | ✅ | Baixo |
| `/agencia-de-inteligencia-artificial/` | agência de inteligência artificial | empresa de IA, consultoria de IA para empresas, IA para empresas | Comercial | Inteligência artificial aplicada ao seu negócio… | Diagnóstico | ✅ | Médio com `/agentes-de-ia-para-empresas/` → mitigado: página-mãe institucional vs. página de produto |
| `/automacao-de-processos-com-ia/` | automação de processos com IA | automação com inteligência artificial, RPA, automação comercial | Comercial | Automação de processos com IA… | Diagnóstico | ✅ | Baixo |
| `/agentes-de-ia-para-empresas/` | agentes de IA para empresas | assistente de IA para empresas, IA para vendas/atendimento | Comercial | Agentes de IA que trabalham no seu processo… | Diagnóstico | ✅ | Médio (ver acima) |
| `/chatbot-com-ia-para-whatsapp/` | chatbot com IA para WhatsApp | atendimento automático no WhatsApp, IA para WhatsApp | Comercial | Atendimento com IA no WhatsApp… | Diagnóstico | ✅ | Baixo |
| `/desenvolvimento-de-sistemas-personalizados/` | desenvolvimento de sistemas personalizados | software sob medida, sistemas web personalizados, empresa de desenvolvimento | Comercial | Desenvolvimento de sistemas personalizados para o seu processo | Diagnóstico | ✅ | Consolidada — sinônimos tratados na própria página (sem páginas-clone) |
| `/desenvolvimento-de-saas-e-mvp/` | desenvolvimento de SaaS | desenvolvimento de MVP, produto digital, plataforma | Comercial | Do MVP ao SaaS… | Diagnóstico | ✅ | Baixo |
| `/crm-personalizado-e-automacao-de-vendas/` | CRM personalizado | automação de vendas, automação comercial, follow-up automático | Comercial | CRM do jeito que seu comercial vende… | Diagnóstico | ✅ | Baixo |
| `/integracoes-de-sistemas-e-apis/` | integração de sistemas | integração de APIs, modernização de sistemas | Comercial | Integração de sistemas e APIs… | Diagnóstico | ✅ | Baixo |
| `/diagnostico/` | diagnóstico empresarial gratuito | — | Transacional | Descubra o que está travando o crescimento… | Quiz | ✅ | — |
| `/cases/` | cases FlowAI | — | Prova | Provas de verdade — ou nenhuma | Diagnóstico | ✅ (aguardando cases autorizados) | — |
| `/sobre/` | FlowAI agência | quem é a FlowAI | Institucional | Crescimento e tecnologia… | Diagnóstico | ✅ | — |
| `/blog/` | blog marketing IA sistemas | — | Informacional | Conteúdo para quem decide | Contato | ✅ estrutura (artigos em produção) | — |
| `/contato/` | contato FlowAI | — | Navegacional | Vamos conversar sobre a sua operação | WhatsApp | ✅ | — |
| `/politica-de-privacidade/` · `/termos-de-uso/` | — | — | Legal | — | — | ✅ | — |

## Grupos de palavras → páginas responsáveis

- **Institucional** (FlowAI Digital, FlowAI agência, FlowAI sistemas…) → `/`, `/sobre/`
- **Marketing** → `/agencia-de-marketing-digital/` (mãe), filhos: tráfego, SEO, sites, tracking
- **IA** → `/agencia-de-inteligencia-artificial/` (mãe), filhos: automação, agentes, chatbot
- **Desenvolvimento** → `/desenvolvimento-de-sistemas-personalizados/` (mãe), filhos: SaaS/MVP, CRM, integrações
- **Comercial** (automação de vendas, follow-up, dashboard comercial) → CRM + tracking + chatbot
- **Local** (…no Rio de Janeiro) → trabalhado organicamente em `/`, `/sobre/`, `/contato/` e no schema Organization. Página local dedicada: **não criada** — só deve existir com conteúdo local verdadeiro (cases locais, dados da operação). Registrado em CONTEUDO-PENDENTE.md.

## Links internos (implementados)

- Home → 13 páginas de serviço (pilares + soluções por necessidade) + diagnóstico + cases + blog.
- Cada serviço → 3 serviços relacionados + diagnóstico + home (breadcrumb).
- Footer → todos os serviços + institucionais + legais.

## Dados estruturados

- Todas as páginas: `Organization` + `WebSite` (layout global).
- Serviços: `Service` + `BreadcrumbList` + `FAQPage`.
- Home: `FAQPage`.
- Sem `LocalBusiness` com endereço (endereço físico não publicado — não inventar). Sem `AggregateRating`, sem `Offer`, sem preços.

## Blog — plano editorial (25 pautas)

Prioridade 1 (fundo de funil, pilar sistemas): custos de sistema personalizado; sob medida vs. pronto; como funciona o desenvolvimento; CRM personalizado vale a pena; como criar um SaaS; etapas de um MVP.
Prioridade 2 (IA): agentes de IA; automação de WhatsApp; processos automatizáveis; chatbot vs. agente; IA na qualificação; follow-up automático; ROI de automação; reduzir tarefas manuais.
Prioridade 3 (marketing/dados): escolher agência; agência tradicional vs. IA; landing page de alta conversão; posicionamento no Google; GEO; marketing+tecnologia; tracking server-side; qual campanha gerou a venda; integrar CRM/marketing/vendas; dashboard comercial; integrar sistemas antigos.

Cada artigo: URL própria, title/description exclusivos, H1 único, sumário, autor real, datas reais, breadcrumbs, schema Article, exemplos claramente identificados. **Não publicar em massa; não simular datas.**
