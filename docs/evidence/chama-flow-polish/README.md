# Refinamento da Loja, Entregador e exemplos

Pedido de Gabriel em 17/11/2026. Escopo: apresentação e interação do B11, com as regras de prazo, descrição, autoria, versão e recibos preservadas. Na Loja, status semântico junto ao pedido, dispensa no cabeçalho e em modal, reabertura em modal ao lado do deslize de finalização, botão de nova solicitação reutilizado da revisão, rótulo de mensagem legível e horários à direita. No Entregador, recentes compactos e informações de estado apenas no histórico.

A base mantém 60 exemplos encerrados em 14 dias. Varia quantidade diária, participação por loja, horários, resposta e origens de encerramento; contém reaberturas anteriores. A revisão não acrescenta pendências artificiais nem muda vínculos. Na atualização da operação pública, somente exemplos intocados podem ser substituídos; contatos criados ou alterados, configurações e recibos são preservados.

Referências locais inspecionadas: [Loja anterior](../chama-confirmacao-loja/loja-awaiting-desktop.png), para alinhamento do cabeçalho e redução de ações repetidas; [Entregador anterior](../chama-confirmacao-loja/courier-direct-mobile.png), para preservar o deslize e remover duplicação dos eventos. Componentes atuais de revisão, modal e deslize fornecem a apresentação aprovada. O feedback aplica-se a esta revisão do Chama.

Validação local: typecheck, testes, lint, fronteiras, auditoria e build aprovados. Nove cenários do fluxo completo passaram, incluindo finalização por deslize, descrição obrigatória nos modais, cancelamento com retorno do foco, resposta perdida, concorrência entre abas e prazo automático. Revisão em 360, 390, 768 e 1440 px sem transbordamento; Axe WCAG A/AA sem violações e sem erros JavaScript nos quatro apps verificados. API e relógio exclusivos de teste, Chrome com sandbox sob usuário sem privilégios.

[Resultados](results.json) · [Loja e deslize](loja-awaiting-desktop.png) · [Modal de reabertura](loja-reopen-mobile.png) · [Modal de dispensa](loja-dismiss-mobile.png) · [Entregador](courier-direct-mobile.png).

Publicação: em preparação; os resultados automatizados não substituem validação com usuários.
