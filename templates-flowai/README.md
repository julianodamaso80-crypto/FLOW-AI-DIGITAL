# Sistema Editorial FlowAI v2.0
Renderiza carrosseis editoriais (5 slides cada) a partir do output do 
Cacador_noticias_ia. Gera 2 formatos: Instagram (1080x1350) e LinkedIn 
(1200x1500). Cada execucao processa multiplos carrosseis em sequencia.
## ESTRUTURA DOS SLIDES
GANCHO -> CONTEXTO -> PROVOCACAO -> CONTRA-INTUITIVO -> PERGUNTA
Modo: editorial. Sem CTA, sem mencao a servicos da FlowAI, sem "12 squads".
## ARQUIVOS
- slide-1-gancho.html ate slide-5-pergunta.html: templates HTML
- gerar-posts.js: script Puppeteer
- dados.json: input diario (preenchido pelo Cacador)
- dados-exemplo.json: referencia fixa para teste
- package.json: dependencias
- posts/: output (criado automaticamente)
- _backup_pitch_2026-04-27/: versao anterior preservada
## COMO TESTAR
cd "C:\Users\damas\Documents\PROJETOS\FLOW AI DIGITAL\templates-flowai"
node gerar-posts.js dados-exemplo.json
Resultado esperado: 10 JPGs em posts\2026-04-27\carrossel-1-pwc-20-levam-74\
## USO DIARIO
1. Cacador_noticias_ia roda 7h, gera dados.json com array de carrosseis
2. Juliano executa: node gerar-posts.js dados.json
3. JPGs ficam em posts\YYYY-MM-DD\[slug]\
4. Juliano revisa e agenda no Buffer/Metricool
## ESTRUTURA DO dados.json
Array "carrosseis" com objetos contendo todos os campos dos placeholders 
de cada slide. Ver dados-exemplo.json para referencia completa.
## REGRAS EDITORIAIS
1. NUNCA mencionar squads, agentes, "Call de alinhamento" no corpo
2. Slide 5 sempre pergunta aberta, nunca CTA de agendamento
3. Tom jornalistico-analitico
4. Fonte verificavel obrigatoria
## CHANGELOG
- v2.0.0 (2026-04-27): Refatoracao editorial. Multiplos carrosseis por execucao. Hardcodes removidos.
- v1.0.0: Estrutura pitch (backup em _backup_pitch_2026-04-27/)
