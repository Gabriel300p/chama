# Backlog e evoluções · Central do Chama

## Alinhamento e fonte

Gabriel solicitou uma seção própria para evoluções futuras e confirmou: somente documentação; fichas de produto; confirmação bilateral de conversa, sem exigir solução da entrega; auxílio humano com orientação do Admin; papel da IA em exploração; consolidação do histórico com contexto; sem prioridades ou prazos; publicação na Central existente. As perguntas de cada funcionalidade ficam abertas para sua etapa futura.

Rota: `/product/backlog`. Fonte editorial única: `apps/docs/src/content/backlog.ts`; interfaces editoriais em `backlog-types.ts`. B01–B08 mantêm a identidade histórica; B09/B10 acrescentam confirmação bilateral e chat. V01/V02, O01 e H01/H02 distinguem validação, operação e frentes existentes. Não há nova API operacional nem mudança de domínio ou armazenamento.

Base isolada: `8892d7cf86155a241b04052fe2897fb870c937d2`, cujo runtime publicado era `5744ceb661b44e042576061d0158d171c3ee9cfa` (conferido em `/release.json`). Essa base preserva o Entregador escuro, a operação pública única, o PWA e as frentes separadas já publicadas. O checkout principal tem trabalho concorrente em Admin, Loja, UI e Central; nenhum desses arquivos pendentes foi importado para esta entrega.

Histórico consultado: matriz em `docs/definicao-chama/04-decisoes-backlog.md`, regras até seções 16–17 e prova de conceito de push em `/root/workspaces/chama-courier-push/docs/evidence/courier-push/README.md` (frente observada em `977f3548cc32251d46f1a8cb7ea711fa74f64043`, incluindo arquivos locais). Código isolado e testes controlados não são classificados como funcionalidade publicada nem evidência física.

## Referência visual e implementação

Skill `design-references` aplicada. Inspecionada a imagem `docs/evidence/chama-central-wefit/live-home-desktop.png`: contribui com navegação lateral, hierarquia editorial, respiro e laranja pontual. A direção registrada em `docs/design/README.md` permanece vigente; `DocPage`, componentes e tokens existentes fornecem os temas e índices. Não houve nova pesquisa de estilo ou geração de imagem. As fichas usam expansão nativa acessível por teclado; título, situação e comportamento ficam visíveis sem expandir. Não há seletor de prioridade, ferramenta de gestão ou alteração funcional dos apps.

Decisões e Entrega atual apontam para o backlog. Trechos obsoletos dessas páginas foram alinhados ao PWA e ao Entregador já publicados e à pausa integrada. O documento histórico recebe apenas uma indicação de destino atual; regras ganham um registro aditivo, sem reescrever RN01–RN09.

## Verificação e publicação

Resultados e leitura do destino serão registrados em `docs/evidence/chama-product-backlog/`. Validar tipos, lint, build da Central, fronteiras e navegação; revisar temas claro/escuro, desktop/celular, fichas, âncoras, teclado, origem e links. Publicar apenas após validação do candidato e conferir o domínio permanente sem autenticação. Preservar os builds dos apps e a API existentes.

Sem novo provedor ou contratação. A construção e publicação usam recursos/cotas existentes da VPS e da Vercel; não demonstram benefício de uso. Pesquisa com usuários e validação física permanecem pendentes.

Revisão local concluída: tipos/lint/build e fronteiras passaram; quatro auditorias de acessibilidade sem violações, com fichas expandidas, e navegação validada em claro/escuro, 390/1440 px. [Relatório e capturas](../evidence/chama-product-backlog/README.md). Revisão React pela skill `vercel:react-best-practices`: composição estática, sem estado ou efeitos novos, expansão nativa e carregamento por rota.
