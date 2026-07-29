# CONTEUDO-PENDENTE — informações que dependem do proprietário

**Data:** 29/07/2026 · Redesign site-v8

Itens removidos do site por falta de comprovação, e dados necessários para completar o conteúdo. Nada abaixo foi substituído por número inventado — as seções usam explicações qualitativas até haver comprovação.

## 1. Afirmações removidas (só voltam com comprovação interna ou autorização)

| Afirmação do site antigo | Situação | O que é preciso para publicar |
|---|---|---|
| "129 agentes de IA" / "12 squads" | Removida | Comprovação interna de que a estrutura existe dessa forma |
| "Resposta em 5 minutos" | Removida (virou "resposta rápida/imediata" qualitativa no contexto de automação) | Métrica real medida da operação |
| "7 follow-ups automáticos" | Removida | Confirmação da cadência real implantada |
| "80% dos leads morrem sem segunda resposta" | Removida | Fonte verificável do dado |
| "Atribuição de 100%" / "tracking imune a bloqueios" | Removida (a página de tracking nega isso explicitamente, por honestidade) | — (não recomendo voltar) |
| Chats simulados com valores ("CPA R$ 28", "faturou R$ 180k", "venda R$ 12k") | Removidos | Dados reais autorizados de cliente |
| 4 depoimentos (Rafael Monteiro, Bruno Carvalho, Patrícia Almeida, Thiago Ribeiro) com fotos randomuser.me | **Removidos integralmente** (fictícios) | Depoimentos reais, por escrito, com autorização de nome/foto |
| Comparativo "agência tradicional vs. agência de IA" com percentuais | Removido | Reescrever sem números inventados, se desejar |

## 2. Dados do proprietário necessários

1. **CNPJ e razão social** — para rodapé e documentos legais (não publicados por não estarem confirmados).
2. **Endereço físico** (se quiser publicar) — hoje o site diz apenas "Rio de Janeiro · Brasil". Sem endereço → sem schema LocalBusiness.
3. **Instagram oficial** — assumi `@flowaidigital` (https://www.instagram.com/flowaidigital). **Confirmar o handle**; se for outro, alterar em `src/lib/site.ts` (INSTAGRAM_URL).
4. **E-mail de contato público** (se desejar publicar no site/rodapé).
5. **Cases reais**: para cada um — contexto, problema, solução, tecnologia, processo, resultado comprovado, período e autorização por escrito do cliente.
6. **Depoimentos reais** com autorização de nome, cargo, empresa e foto.
7. **IDs de analytics**: GTM/GA4/Meta Pixel (o site antigo NÃO tinha nenhum; o novo está preparado, mas nenhum ID fictício foi criado). Quando houver IDs reais, implementar com eventos: view_service, click_whatsapp, quiz_open, quiz_started, quiz_step_completed, quiz_completed, whatsapp_opened.
8. **Google Business Profile** — criar/atualizar com o novo número (21) 99220-8062 e manter consistência com o site.
9. **História real da empresa** (fundação, equipe, tempo de mercado) para enriquecer /sobre — hoje a página fala de posicionamento e método, sem datas nem números não confirmados.
10. **Decisão sobre a API de diagnóstico PDF** (`/api/diagnostico` do site antigo): foi preservada no deploy, mas o novo quiz não a utiliza (decisão: lead direto ao WhatsApp, sem backend). Definir se será mantida, reativada ou desligada.

## 3. Pendências de produto

- **Artigos do blog**: estrutura pronta e 25 pautas priorizadas no MAPA-SEO.md. Escrever com experiência real (nada de publicação em massa por IA). Ao publicar o primeiro artigo, criar rota `/blog/<slug>/` com schema Article e adicionar ao sitemap.
- **Captura de leads em backend**: por decisão do proprietário (29/07/2026), o quiz envia direto ao WhatsApp sem salvar em servidor. O código foi estruturado para receber um endpoint depois (função única de persistência no Quiz.tsx + progresso salvo em sessionStorage). Recomendo evoluir para captura em backend (n8n/Supabase/API própria) para não perder leads que abandonam antes de enviar a mensagem.
- **Quiz como modal na home**: o briefing pedia página + modal. Implementado como página dedicada `/diagnostico/` (todos os CTAs levam a ela) — mais leve e estável no mobile. Se o modal for indispensável, o componente `Quiz` já é reutilizável em um drawer.
- **Search Console**: reenviar sitemap após o go-live e monitorar as novas URLs.
