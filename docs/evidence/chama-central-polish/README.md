# Central · acabamento visual e navegação

Pedido de Gabriel: retrato vertical com texto ao lado; cinza do Admin; padrões mais visíveis; navegação com ícones e movimento; landing destacada; novos cards preservando as ilustrações e retirando o botão com sombra. Escopo: Central, sem mudanças funcionais nos apps.

## Direção e referências inspecionadas

- [Admin](reference-admin-gray.png): fundo grafite `#101112`, superfícies `#17191b`/`#252729`, contraste e bordas discretas. Feedback restrito ao tom de cinza: “gosto mais daquele tom de cinza”.
- [Central anterior](reference-central-home.png): três ilustrações equivalentes, grade, tipografia e shell editorial. Gabriel gostou das ilustrações e rejeitou o arredondamento inconsistente e a sombra do botão. Isso não rejeita toda a composição nem aprova previamente os novos cards.
- Fontes, hashes e contribuições em [references.json](references.json). Não houve nova geração, dependência ou serviço pago. O registro pertence ao projeto; não foi publicado no corpus central como preferência global.

O retrato mantém a proporção original 1122×1402, sem recorte, com texto ao lado a partir de 1024px. Os cards usam raio de 16px, superfície neutra e rodapé integrado, sem sombra. A landing fica abaixo de Visão geral, fora do grupo Design. Padrões de uso inicia aberto e recebe destaque; as quatro famílias e todos os submenus permanecem.

Framer Motion já existente coordena entrada das páginas (280ms), cards (240ms), expansão dos menus e indicador ativo. A preferência de movimento reduzido usa o hook vivo existente, incluindo alteração durante a sessão. Painéis recolhidos ficam inertes e fora da navegação assistiva. Inspeção de capturas comprova composição; execução no navegador comprova os comportamentos testados. Não houve pesquisa com usuários nem medição de ganho de usabilidade.

## Reconciliação da publicação concorrente

A publicação inicial desta tarefa era `a150b37`. Durante a revisão, as fichas técnicas e a finalização do Admin foram publicadas por outra frente. Esta revisão incorpora o commit documental `99e865a`, seguido dos 13 arquivos documentais que diferem do snapshot publicado do Admin, todos conferidos contra o inventário SHA-256 de `admin-finalization/source.json`. [Recibo dos arquivos importados](published-reconciliation.json). A revisão local corrige ainda o shell de URLs desconhecidas da apresentação aposentada.

O build parte do artefato público `e9a39f6b02da11dccbebab4a44fc0864a92e5732`, fingerprint `092ef77cceb51fa3afd5a041cbbb536d8a6a811f05cd6dfa5b363f2117ae7e63`, de 21:55 UTC. A revisão estava suja: o guard compara o objeto inteiro de release, não apenas HEAD. Os 888 arquivos recuperados foram conferidos pelo UID de conteúdo da implantação. [Inventário](current-baseline-manifest.json). O builder atualiza só Docs e compara SHA-256 de todos os arquivos de Loja, Entregador, Admin, Marca e kit; arquivos antigos de Docs permanecem disponíveis para sessões abertas. A árvore principal com alterações locais não foi editada.

## Validação

- Tipos e lint de Docs, build e fronteiras (431 arquivos) passam após a integração.
- [Acabamento](local-polish.json): dois temas, seis larguras (320–1920px), retrato, cards, ícones, landing, padrões, teclado e preferência de movimento ao vivo; nove auditorias Axe sem violações.
- [Layout e menu](reading-layout-and-menu-partial.json): 22 verificações geométricas, 17 auditorias e 55 destinos do menu passaram. Este relatório é parcial: detectou uma regressão do shell em URL desconhecida, corrigida depois. [Reexecução final](reading-interactions.json) passou com teclado, celular, histórico, sete redirects e tratamento da URL desconhecida.
- [Motion](motion.json): hover, pressão, rotas, foco, histórico e exemplos isolados; [backlog](backlog.json): 15 fichas, retorno e estado preservados. Estes dois recortes precedem a reconciliação documental; os recortes de leitura finais cobrem a navegação integrada.
- A revisão visual inspecionou desktop e celular nos dois temas. O aviso existente de chunk acima de 500kB continua; não se afirma redução do pacote.

## Publicação conferida

Disponível em https://chama-portfolio.vercel.app/, fonte `59197259e0d9df7a09f285a03a064637e290bf7e`, implantação `dpl_4tNeXf1B63kcrAqU93g9nV66h5zc`, READY. O artefato de produção passou pela [leitura local](artifact-reading.json) e pelos hashes de todos os [915 arquivos enviados](candidate-readback.json), antes de promover a mesma implantação. A proteção Vercel foi preservada, sem criar bypass.

[Preservação](retained-apps.json): Loja 12 arquivos, Entregador 21, Admin 22, Marca 180 e kit 151 arquivos, idênticos à base mais recente. [Leitura anônima por HTTPS](public-readback.json): 43 arquivos conferidos, incluindo mudanças de Docs, entradas dos quatro apps e metadados do kit 2.1.3. [Dados da publicação](publication.json).

[Acabamento público](public-polish.json): dois temas, seis larguras, 13 verificações, nove auditorias Axe, sem erros; [leitura pública](public-reading.json): três verificações e uma auditoria, incluindo teclado, celular, histórico e redirects. A primeira execução do teste de retrato comparava as dimensões naturais antes de aguardar a imagem externa. O runner foi corrigido para exigir carga completa e dimensão natural positiva; a reexecução confirmou a proporção original em todas as larguras. O [relatório inicial incompleto](public-first-photo-load.json) foi mantido; não foi necessário alterar ou reconstruir o produto.

Inspeção visual do destino: [home escura](public-home-dark-1440.png), [home clara](public-home-light-1440.png), [menu no celular](public-home-menu-light-390.png), [retrato desktop](public-portrait-dark-1440.png) e [retrato celular](public-portrait-light-390.png). Os pixels confirmam o rosto inteiro, composição lateral no desktop, ação integrada dos cards e destaque dos acessos. Os testes de movimento exercitam transições; imagens estáticas não demonstram sua fluidez.

A conferência factual final dos apps permanece na [continuidade da entrega](../../entrega-chama/central-consolidacao.md).
