# Refinamento da Loja, Entregador e exemplos

Pedido de Gabriel em 17/11/2026. Escopo: apresentação e interação do B11, com as regras de prazo, descrição, autoria, versão e recibos preservadas. Na Loja, status semântico junto ao pedido, dispensa no cabeçalho e em modal, reabertura em modal ao lado do deslize de finalização, botão de nova solicitação reutilizado da revisão, rótulo de mensagem legível e horários à direita. No Entregador, recentes compactos e informações de estado apenas no histórico.

A base mantém 60 exemplos encerrados em 14 dias. Varia quantidade diária, participação por loja, horários, resposta e origens de encerramento; contém reaberturas anteriores. A revisão não acrescenta pendências artificiais nem muda vínculos. Na atualização da operação pública, somente exemplos intocados podem ser substituídos; contatos criados ou alterados, configurações e recibos são preservados.

Referências locais inspecionadas: [Loja anterior](../chama-confirmacao-loja/loja-awaiting-desktop.png), para alinhamento do cabeçalho e redução de ações repetidas; [Entregador anterior](../chama-confirmacao-loja/courier-direct-mobile.png), para preservar o deslize e remover duplicação dos eventos. Componentes atuais de revisão, modal e deslize fornecem a apresentação aprovada. O feedback aplica-se a esta revisão do Chama.

Validação local: typecheck, testes, lint, fronteiras, auditoria e build aprovados. Nove cenários do fluxo completo passaram, incluindo finalização por deslize, descrição obrigatória nos modais, cancelamento com retorno do foco, resposta perdida, concorrência entre abas e prazo automático. Revisão em 360, 390, 768 e 1440 px sem transbordamento; Axe WCAG A/AA sem violações e sem erros JavaScript nos quatro apps verificados. API e relógio exclusivos de teste, Chrome com sandbox sob usuário sem privilégios.

[Resultados](results.json) · [Loja e deslize](loja-awaiting-desktop.png) · [Modal de reabertura](loja-reopen-mobile.png) · [Modal de dispensa](loja-dismiss-mobile.png) · [Entregador](courier-direct-mobile.png).

A regressão geral passou em dez cenários, incluindo CSV, teclado, configurações, rotas e recuperação de falhas. Quatro verificações adicionais conferiram a composição do deslize em quatro larguras, o foco ao cancelar e o bloqueio de Escape/fechamento enquanto a dispensa é salva. [Checks nativos](native-checks.json) · [regressão](regression.json) · [modais e composição](layout-review.json) · [Loja móvel](loja-final-mobile.png).

## Publicação

Loja, Entregador, Admin e API publicam a implementação `7174f913c036704d1236d3cb35a425aaeba5827b`. A Central publica `e8ef8f1` e preserva também os ajustes paralelos das ações da Central e dos filtros do Admin. Os arquivos preparados foram comparados integralmente com os deployments antes da promoção; assets imutáveis anteriores, inclusive dos apps embutidos, permanecem disponíveis. A Marca independente não recebeu publicação nesta tarefa.

A atualização partiu do estado vivo na revisão 26, com 69 contatos. Substituiu **somente os 60 exemplos originais intocados**, reconhecidos por comparação completa, e preservou os nove registros adicionais, configurações, quatro operações de criação e dez recibos. A revisão 27 foi comparada integralmente no processo de prova e no serviço instalado. Arquivos completos ficam privados fora do Git; os relatórios contêm contagens e hashes. Houve suspensão breve de gravações, encerrada após a conferência; o ingresso e os demais handlers do host foram preservados. Nenhum serviço externo foi acrescentado.

[Composição dos exemplos](examples.json) · [migração dos exemplos](seed-migration.json) · [conferência instalada](handoff-live.json) · [artefatos](stage-verification.json).

Conferência pública concluída por HTTP e navegador: Central, Loja, Entregador e Admin entregam os artefatos esperados, protocolo 3 e os exemplos renovados. As três rotas embutidas dos apps na Central também foram examinadas. Fontes carregadas, imagens válidas, sem transbordamento ou erros JavaScript; nenhuma escrita de produto no navegador. O POST de bootstrap apenas consulta a sessão comum. O convite de notificações foi fechado localmente, sem ativação de push. O Admin independente e embutido foram conferidos novamente após carregar os gráficos e o tempo médio. A captura dos recentes usa a instância local com dados sintéticos, evitando expor as descrições criadas por visitantes.

[Leitura pública](public-http.json) · [navegador público](public-browser.json) · [recentes com exemplos sintéticos](courier-recent-mobile.png) · [gráfico com os exemplos publicados](admin-examples-desktop.png).

Os checks verificam comportamento e apresentação nos estados examinados; a compreensão operacional com usuários permanece na validação já prevista para o produto.

## Ajuste dos botões · 18/11/2026

Gabriel pediu label visível em “Reabrir solicitação” ao lado do deslize, reabertura à direita do número do pedido após finalizar e a mesma apresentação secundária para dispensar. A revisão mantém as regras e os modais. No celular, o texto ocupa duas linhas e ambos os controles continuam lado a lado. Referência inspecionada: a [captura anterior da Loja móvel](loja-final-mobile.png), para localizar a ação antes apresentada somente por ícone; o botão secundário já existente no finalizado fornece o estilo solicitado.

Typecheck, lint, build e fronteiras aprovados. A conferência no navegador verificou as três situações, cancelamento com retorno do foco, finalização por teclado e as larguras 360, 390, 768 e 1440 px. Sem transbordamento, erros JavaScript ou violações Axe WCAG A/AA no estado examinado. [Resultados](action-labels/browser.json) · [ao lado do deslize](action-labels/awaiting-390.png) · [finalizado](action-labels/closed-1440.png) · [dispensa](action-labels/pending-1440.png).

O ajuste foi publicado na Loja independente e na Loja embutida na Central a partir de `daf082e`. Conferência pública de versão, carregamento e largura móvel aprovada, sem escritas de produto. Entregador, Admin e Marca embutidos foram preservados por comparação de 242 arquivos; a API e os dados da operação permaneceram em uso. [Publicação](action-labels/publication.json) · [arquivos conferidos](action-labels/stage-verification.json) · [navegador público](action-labels/public.json).
