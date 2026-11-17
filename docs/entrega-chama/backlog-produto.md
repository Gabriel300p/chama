# Backlog e evoluções · Central do Chama

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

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

## V2 · mosaico editorial

Gabriel escolheu o mosaico após comparação HTTPS e confirmou conceitos visuais com movimento sutil, sem simular fluxos. A implementação foi isolada em `feat/chama-backlog-mosaic`, baseada na revisão pública `d9901258d54ac4efaf79283c16420dad87cac325`, preservando o capítulo de movimento da marca e o trabalho concorrente.

A página mantém `/product/backlog` e os identificadores/âncoras das fichas. Apresentação em `backlog-highlights.ts`; conteúdo integral continua em `backlog.ts`. Miniinterfaces são decorativas, sem controles fictícios acionáveis. A ficha abre em modal central e pode ser compartilhada por âncora; fechar restaura foco e navegador Voltar continua utilizável. Os demais grupos usam expansão nativa e abrem as mesmas fichas. Sem mudança em regras de atendimento, contratos, dados ou apps.

Direção e feedback estão registrados em `docs/design/README.md`; referência escolhida e verificação em `docs/evidence/chama-backlog-mosaic/`. A publicação será somente da Central, mantendo os artefatos dos apps byte a byte e sem reiniciar a API.


## Detalhes em páginas próprias

O ajuste seguinte mantém o mosaico aprovado e substitui as 15 fichas em modal por páginas `/product/backlog/<slug>`, cada uma com conceito visual específico e amplo. A largura de galeria/detalhe é 1100px, alinhada ao shell. Fichas canônicas continuam integrais, como apoio recolhível; os cinco conceitos principais têm destaque editorial. Navegação, compatibilidade de hashes antigos e retorno ao ponto de leitura fazem parte do recorte. Apps e contratos operacionais não mudam. [Direção, validação e publicação](../evidence/chama-backlog-pages/README.md).


## B11 · registro de retorno e contestação · 17/11/2026

Novo briefing solicitado por Gabriel para dimensionar a próxima fase antes de implementar. Fonte: `docs/product/briefing-finalizacao-contato.md`. Ficha: `/product/backlog/registro-retorno-contestacao`. Situação: **Briefing definido · implementação pendente**. Documentação de porte P; implementação futura de porte G, sem prazo ou orçamento estimado.

O fluxo escolhido registra sete resultados pelo entregador, distingue Pendente/Atendido/Dispensado e permite contestação pela Loja em até 24 horas. B05 é detalhado dentro dessa fase; B09 mantém sua identidade e rota como alternativa histórica, fora do fluxo escolhido. O destaque de confiança do mosaico passa a B11, preservando a composição. A fonte canônica do briefing é importada na ficha e oferecida para download, sem cópia editorial independente.

A tarefa publica somente documentação e backlog da Central, preservando os consumidores e a API. Verificação e publicação ficam em `docs/evidence/chama-retorno-briefing/`.


## Implementação de B11 — 17/11/2026

Gabriel autorizou construir e publicar após o briefing. O ciclo foi integrado à API e aos três apps, validado em operação isolada e publicado nos destinos existentes. A ficha B11 passa a Publicado; B05 é entregue dentro dela, enquanto B09 continua como alternativa histórica. [Validação e publicação](../evidence/chama-retornos/README.md).


## Revisão de B11 — decisão da Loja · 17/11/2026

Após rejeitar a primeira experiência, Gabriel definiu a restauração do deslize direto no Entregador e a decisão de finalização/reabertura pela Loja. O [briefing vigente](../product/briefing-finalizacao-contato.md) substitui a versão de sete resultados, agora [histórica](../product/briefing-finalizacao-contato-v2-historico.md). A mesma ficha e rota B11 passam a apresentar a regra revisada, diagrama, papéis, estados, exemplos e dimensionamento. B05 continua integrada; B09 é antecedente da decisão atual.

Descrição é opcional ao finalizar e obrigatória ao reabrir ou dispensar. Aguardando Loja vence em 24 horas desde o deslize; automático é identificado como Loja não confirmou. Qualquer encerramento pode reabrir em até 24 horas inclusivas. A implementação envolve API e três apps com protocolo 3 e migração do estado vivo. Documentação P; implementação G. [Situação e evidências da revisão](../evidence/chama-confirmacao-loja/README.md).

A revisão de B11 foi publicada em 17/11/2026 nos mesmos destinos. O estado vivo (66 contatos, revisão 18) foi transferido com configurações e recibos, e as leituras públicas confirmaram protocolo 3. [Evidências da revisão publicada](../evidence/chama-confirmacao-loja/README.md).
