# Notificações implementadas na Central · 17/11/2026

Pedido de Gabriel: a pesquisa fazia as notificações parecerem apenas backlog, embora já existam implementações; explicar o funcionamento em uma seção existente, sem criar uma tela própria. Base integrada e publicação observada: `f3fdbec90201b3ea15074cf583e8cd7447f8fec1`.

## Correções

- A entrega atual mantém o endereço `/product/delivery#notificacoes`, com título “Notificações e Web Push já implementados” e acesso direto pelo resumo do Entregador. O guia canônico explica avisos no Entregador, avisos na Loja, SSE, Web Push, permissão e recuperação. Não duplica a fonte em uma página nova.
- A ficha de engenharia do Entregador passa a nomear explicitamente a seção de notificações e Web Push. A âncora publicada `avisos-no-app-e-fora-dele` foi preservada. A descrição do retorno foi alinhada ao B11 vigente: deslize do Entregador e decisão pela Loja.
- H02 preserva identidade e URL, com título “Validação do Web Push”. Assim, o backlog acompanha o recebimento físico ainda pendente, enquanto a documentação da entrega descreve o implementado.
- A busca antes apresentava três trechos da mesma ficha H02 em primeiro lugar. Agora apresenta o melhor trecho de cada página antes de repetir outras seções da mesma página, mantendo o limite de três trechos por página, o total e os critérios de relevância. Não há favorecimento por rota ou palavra específica.

## Validação

Tipos, lint, build, 32 testes da Central, inventário técnico e fronteiras aprovados. A regressão de busca verifica diversidade, limite de resultados e conservação do total. A [comparação do índice publicado anterior com o novo](search-comparison.json) mostra entrega e engenharia primeiro para “notificações” e “notificações push”.

O [navegador local](local-browser.json) conferiu 16 buscas (singular, plural, push e combinação) em 390/1440 px e temas claro/escuro. Resultados acessíveis, abertura da seção entregue, acesso pelo resumo, âncora antiga de engenharia, identificação da validação no backlog e ausência de erro de página ou overflow conferidos. As capturas no [celular](search-mobile.png) e [desktop](search-desktop.png) foram inspecionadas.

Skills aplicadas: `pandora-playwright`, `vercel:react-best-practices`, `vercel:verification`, `vercel:deployments-cicd`, `vercel:vercel-cli` e `vercel:access-protected-vercel-deployment`. A alteração reutiliza a composição existente, sem nova direção visual. Não há mudança funcional nos apps/API, envio de notificações ou contratação de serviço. A validação física segue pendente e não foi inferida da documentação ou dos testes de navegador.
