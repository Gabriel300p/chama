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

## Publicação conferida

A Central foi publicada a partir da fonte limpa `a2a8dcafc1693d775821251d5c9df6a0d1664a72`, integrada à main e incluindo o fechamento paralelo B11 `1bff3cd`. O destino mudou durante a preparação; a promoção foi interrompida pelo controle de concorrência. A montagem foi refeita com os arquivos efetivamente publicados em `dpl_G7EGtVqsebmC8mhBQR1TZWc9WPFt`, preservando também seus assets imutáveis. Não foi republicada uma cópia anterior dos apps.

- [Candidato final](stage-verification.json): `dpl_DTm6ndAWYtMW2oR9e7b4SH4bTaYM`, produção preparada sem promoção automática, 2.066 arquivos comparados por identidade e HTML/release conferidos com autenticação existente. Os mesmos arquivos foram promovidos.
- [Apps embutidos](retained-apps.json): 246 arquivos de Loja, Entregador, Admin e Marca idênticos à publicação corrente anterior. API e destinos independentes não foram republicados ou reiniciados por esta tarefa.
- [Leitura HTTP pública](public-http.json): HTML e revisão exatos no domínio canônico. [Navegador público](public-browser.json): 16 buscas em quatro combinações de tamanho/tema, links e seções conferidos, sem erros de página. “Notificações” e “notificações push” apresentam entrega e engenharia primeiro; singular e push também oferecem a seção entregue entre os resultados visíveis.

Não houve disparo de notificações, mudança de provedor ou contratação. Builds, publicação e arquivos retidos usam recursos/cotas existentes, sem apuração de custo incremental. A conferência comprova conteúdo e descoberta na Central; não certifica recebimento em aparelhos físicos ou ganho operacional.

Destinos: [Entrega atual · notificações implementadas](https://chama-central.vercel.app/product/delivery#notificacoes), [Entregador · notificações e Web Push](https://chama-central.vercel.app/engineering/entregador#avisos-no-app-e-fora-dele) e [validação do Web Push](https://chama-central.vercel.app/product/backlog/notificacoes-push).
