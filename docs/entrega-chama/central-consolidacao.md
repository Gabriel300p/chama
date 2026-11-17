# Central · consolidação para a entrega

## Decisões confirmadas

A Central explica o Chama para a banca e leitores futuros, com uma síntese na home e aprofundamento nos capítulos. A etapa atual consolida estrutura, narrativa e navegação. A conferência factual final ocorre após Gabriel informar que os ajustes dos apps terminaram; publicar esta etapa não declara o produto finalizado.

A home mantém os três cards ilustrados e usa “Precisou? Chama.” como título único, com uma explicação funcional. Visão do produto continua separada. A organização atual usa Produto, Experiência de uso, Design e Engenharia. Experiência de uso reúne os seis capítulos antes em Padrões de uso; Produto incorpora Versão atual, critérios e backlog. Design mantém os submenus completos de Marca, Fundamentos, Componentes e Processos. A apresentação separada é absorvida; os sete endereços anteriores redirecionam para os capítulos correspondentes.

A base desta etapa é a revisão pública `67f044670f88165406ffa03c57658c0c208b43af`, com kit 2.1.3. O checkout principal possui trabalho de outras frentes; esta implementação ocorre em `feat/chama-central-consolidation`, sem editar ou incorporar arquivos locais pendentes dos apps.

## Consolidado nesta etapa

- Problema do briefing, públicos e separação de responsabilidades; produto organiza o contato, pessoas conduzem a conversa.
- Síntese da home: problema, funcionamento, decisões, design/construção e entrega, com acesso direto aos capítulos.
- Aberturas de Produto, Jornada, Decisões, Marca, Construção com IA, Arquitetura e Entrega. A essência vem antes das tabelas e relatórios; os detalhes continuam acessíveis.
- Decisões antes das convenções históricas. Foto ilustrativa do problema e roteiro de demonstração reaproveitados da apresentação; o guia da marca e os exemplos de processo já preservam os demais conteúdos úteis.
- Utilitários de acesso aos apps/landing separados da apresentação. Redirecionamentos, menu completo, breadcrumbs e leitura anterior/próxima preservam a navegação; backlog conserva sua sequência própria.
- Correção factual pontual: manifesto/instruções PWA publicados, com validação física pendente. A home não afirma mais que a demonstração inteira depende de Tailscale.

## Conferência final após os ajustes dos apps

Esta é a continuidade da mesma entrega, não uma nova fila operacional. Manter os itens abaixo pendentes até revisar a implementação efetivamente integrada e seus destinos publicados.

| Assunto | Conferência necessária | Atualizar na Central |
|---|---|---|
| Loja | Envio, revisão, acompanhamento, participantes, erros e pausa no fluxo final | Visão, Jornada, Experiência de uso, Versão atual e capturas |
| Entregador | Recebimento, leitura, retorno, confirmação, estados e instalação na revisão final | Jornada, Experiência de uso, Versão atual e eventual capítulo de evolução já integrado |
| Admin | Dashboard, consulta, filtros, exportação, cadastro e configurações realmente publicados | Experiência de uso, Versão atual, arquitetura e exemplos de componentes utilizados |
| Integração e acesso | URLs públicas/privadas, compartilhamento da sessão, reconexão e persistência no destino | Roteiro, arquitetura, Versão atual e instruções de demonstração |
| Componentes e marca | Componentes de fato utilizados, contagens, identidade adotada e arquivos do kit | Home, catálogo, fundamentos e guia da marca |
| Evidências | Revisão fonte, cenários e destino de cada relatório; imagens condizentes com a versão final | Versão atual, critérios e capturas da demonstração |
| Backlog | Separar o que continua futuro, o que virou implementação e o que ainda exige validação | Fichas canônicas e links de origem, mantendo IDs/rotas |
| Avaliação | Confirmar se houve pesquisa ou teste físico novo; registrar apenas resultados comprovados | Hipóteses, limitações e próximos aprendizados |

Fechamento: identificar uma revisão de entrega, confrontar os pontos acima com a implementação e os destinos, substituir as capturas necessárias, corrigir contradições e repetir os fluxos afetados. Preservar o histórico e as origens dos relatórios anteriores. Testes técnicos não equivalem a benefício operacional ou pesquisa com usuários.

## Verificação e publicação

Resultados da etapa atual ficam em `docs/evidence/chama-central-consolidation/`. O build de publicação parte do artefato público verificado, atualiza somente a Central e compara os hashes dos apps e do kit. Não altera API, dados de demonstração ou frentes em andamento. A publicação deve ser conferida por HTTPS no domínio permanente.


### Primeira etapa concluída

Publicada e verificada em https://chama-portfolio.vercel.app/, fonte `a150b3702d0d8cae07c6013b06257c53ef575997`. A abertura, os quatro grupos com submenus completos, as sete sínteses e os redirects estão no destino permanente. Tipos, lint, build, fronteiras, navegação, acessibilidade e regressão do backlog/motion passaram nos recortes registrados. Apps e kit foram preservados byte a byte. [Publicação e evidências](../evidence/chama-central-consolidation/README.md).

A etapa factual final permanece pendente até a conclusão dos ajustes dos apps; a matriz acima é o ponto de retomada. A próxima atualização deve partir da revisão publicada, preservando esta estrutura e as frentes posteriormente integradas.

### Acabamento visual e navegação

Pedido seguinte: retrato sem recorte, cinza do Admin, padrões e landing mais visíveis, ícones e movimento de navegação, novos cards com as mesmas ilustrações. Implementação isolada em `feat/chama-central-polish`. Referências, comentários originais, hashes e validação ficam em [acabamento da Central](../evidence/chama-central-polish/README.md); preferência restrita ao projeto, sem publicação no corpus global.

Durante a tarefa, fichas técnicas e finalização do Admin chegaram ao domínio permanente. A base foi reconciliada com `99e865a` e o snapshot documental do Admin antes de publicar. Os binários de todos os apps e do kit vêm do artefato público mais recente e são comparados byte a byte. Nenhuma alteração local da árvore compartilhada foi editada. A revisão final de fatos continua pendente conforme a matriz acima.

Acabamento publicado em https://chama-portfolio.vercel.app/, fonte `59197259e0d9df7a09f285a03a064637e290bf7e`, implantação `dpl_4tNeXf1B63kcrAqU93g9nV66h5zc`. Capturas públicas, 915 hashes de upload, 43 leituras HTTPS e os testes finais de navegação/temas/movimento estão no registro acima. Os 55 destinos do menu e capítulos das frentes recentes permanecem. Retomar desta revisão ou de uma posterior comprovadamente publicada, preservando os consumidores mais recentes; a árvore compartilhada continua com trabalho pendente de outras frentes. Não houve novas dependências ou assets pagos.

Correção seguinte publicada: ícones somente em grupos/subseções, páginas sem ícones, landing como link discreto no rodapé da sidebar. Fonte `6b56d8c77a2223c349a2ef6952e7499bdc376cce`, implantação `dpl_H5R2SwEmA3EZEK2KRXjq1vETXLpU`, mesmo domínio permanente. [Pedido, implementação e validação pública](../evidence/chama-central-nav/README.md). Esta revisão substitui o painel destacado da landing; a revisão factual final continua pendente.

Reorganização posterior publicada: **Produto · Experiência de uso · Design · Engenharia**, com Processos no Design. Produto incorpora Versão atual, critérios e backlog; os seis capítulos de uso ficam em seção própria. Breadcrumbs, categorias, links relacionados e leitura sequencial acompanham a mudança, mantendo os endereços. Fonte `eae22ba0a7c3c142599c8bc5f81341371d868a7d`, implantação `dpl_41nFej4xGxRbQtNcbJv918xc8yub`, no domínio permanente. A publicação concorrente da Loja (`493a4f6`) foi incorporada e preservada. [Decisões, reconciliação e verificações públicas](../evidence/chama-central-sections/README.md). A revisão factual final continua conforme a matriz acima.

### Código e qualidade da Central

Avaliação e refatoração publicadas em 17 de novembro de 2026: [Central: código e qualidade](https://chama-portfolio.vercel.app/engineering/central), em Engenharia. O capítulo e o relatório versionado apresentam engenharia reversa, decisões e riscos, SOLID aplicado, antes/depois e medições de carregamento, complexidade, memória e cache. O cadastro de páginas, navegação, documentos, modelos de diagramas e preferência de movimento foram reorganizados; capítulos e exemplos carregam sob demanda. A direção visual foi preservada.

Preferência confirmada: **todos os grupos e submenus começam fechados em qualquer URL**. A escolha manual continua durante a navegação SPA; recarregar reinicia tudo fechado, sem storage. Ícones continuam apenas nas seções e a landing permanece no rodapé da sidebar.

Fonte publicada `314d9bce68b85ac3765c060e80d73dd35b8166cb`, implantação `dpl_HXD67qLyDhhujvG9dh1Fa2K4MeYr`, no mesmo domínio permanente. A base concorrente `0a447e60218bb7b22d2c8768f7ea37ff10209c07` foi incorporada antes do build; Loja, Entregador, Admin, Marca e kit foram preservados byte a byte. Tipos, lint, testes, fronteiras e verificações locais passaram; a versão pública foi conferida com leitura de bytes, browser e headers. JavaScript inicial aproximadamente 39% menor e imagens no modo reduzido 96% menores são medidas de bytes, sem promessa de ganho equivalente de latência ou usabilidade. [Evidências e limites](../evidence/chama-central-review/README.md).

A conferência factual final permanece pendente conforme a matriz desta continuidade, após os ajustes dos apps. Retomar da revisão efetivamente publicada mais recente; a árvore compartilhada com trabalho de outras frentes não foi editada.

### Textos, navegação e responsividade

Publicado em 17/11/2026 no novo endereço [chama-central.vercel.app](https://chama-central.vercel.app). Gabriel confirmou trocar textos e endereço público, mantendo o anterior funcionando. `chama-portfolio.vercel.app` permanece no mesmo projeto e serve o mesmo artefato, com atribuição automática dos dois domínios.

O início ganhou ícone de casa e a landing mantém o link no rodapé, agora laranja com seta externa. As páginas dos grupos continuam sem ícones e os grupos iniciam fechados. A revisão usa “Central” na narrativa, corrige a contagem fixa de tecnologias e a descrição de Web Push, e esclarece o aprofundamento da própria Central no backlog. Resumos/cards e paginação consideram a largura da coluna; a fronteira móvel de 760px foi corrigida para não sobrepor o conteúdo.

Fonte publicada `66c737cb3c42bfe79fda2a9e2951fb61ce076ae0`, implantação `dpl_F3cuYKpVbjvj9LaTCpcv4v4siH8Q`. Tipos, lint, 32 testes, inventário e fronteiras passam; 73 páginas foram verificadas em cinco larguras e 96 estados da paginação em oito larguras/dois temas. O destino público passou nas interações e em dez auditorias Axe, com leitura de bytes e conferência dos dois domínios. Apps e kit foram preservados byte a byte. [Escopo, problemas encontrados, correções e evidências](../evidence/chama-central-text/README.md).

Os identificadores técnicos de serviços, scripts e arquivos históricos permanecem, assim como as URLs anteriores. Esta revisão não encerra a conferência factual final da matriz acima nem altera as frentes pendentes dos apps.

### Verde, creme e papel das ações

Pedido de Gabriel: mais verde e creme de forma consciente, com laranja apenas para links e botões. A Central agora usa verde nos títulos, etapas, ícones e contexto; creme nos cards/resumos claros e nos títulos sobre verde no escuro. A base cinza, hierarquia e ilustrações foram mantidas. Acentos decorativos deixaram de usar o token de ação. Arte, amostras de paleta e representações de botões preservam seus papéis e cores.

Publicada em 17/11/2026 em [chama-central.vercel.app](https://chama-central.vercel.app), fonte `b0094d21a5f4814c32536d966fba9aef6d7b98e6`, implantação `dpl_9fsYKNCgDze1TgqVfxxLj5cLvnyN`. O endereço anterior serve o mesmo artefato. Tipos/lint, dez testes, fronteiras e build passam; 174 verificações locais cobrem as 73 páginas nos dois temas e amostras móveis. Artefato e destino público passaram em 28 auditorias Axe cada, com contraste e papel das cores verificados. Apps e kit permanecem idênticos à base anterior. [Pedido, referências, capturas e evidências](../evidence/chama-central-colors/README.md).

Esta preferência pertence à Central e não altera a paleta oficial ou os temas dos apps. A conferência factual final do produto continua pendente na matriz acima.

Correção posterior: Gabriel pediu restaurar os cards dos apps da home. Apenas esse componente voltou à aparência neutra da revisão `66c737c`; verde/creme permanecem no restante da Central. Publicado nos dois endereços, fonte `ee2391c0891c9abac7c0d67493768a3c268b49c8`, implantação `dpl_AkXroVswtUD8ArhAMbbxvUwYme3b`. [Escopo, comparação com o arquivo anterior e validação pública](../evidence/chama-central-cards/README.md). A matriz de conferência final continua pendente.

### Menu acompanha a navegação

Gabriel relatou Produto aberto após seguir um link do conteúdo para Engenharia. A expansão agora acompanha a página resolvida: fecha os demais ramos, abre grupo/subseção do destino e revela a seleção dentro da sidebar. Voltar/avançar acompanha a página; hash/query preservam a exploração da mesma tela. Entrada inicial, links diretos e recarga continuam fechados. O menu móvel fecha ao mudar de página e revela a seleção ao reabrir. Esta regra substitui a permanência irrestrita da expansão manual durante toda a navegação SPA.

Publicado nos dois domínios em 17/11/2026, fonte `2744142e366044f5310418018640b43d2b68747d`, implantação `dpl_ESR8PmDHJaUVUqVcUUzpnsPatEMj`. Tipos/lint, 17 testes, fronteiras e build passam. Artefato e destino passaram em 12 verificações agrupadas e oito auditorias cada, incluindo viewport curta, teclado, histórico, links no conteúdo, leitura, subseções e movimento normal/reduzido. Um candidato com seleção fora da viewport não foi promovido; o artefato final também corrige a rolagem interna, sem rolar o documento. [Reprodução, regras e evidências](../evidence/chama-central-navigation/README.md). Cores, cards neutros, apps e kit foram preservados; a conferência factual final continua pendente na matriz acima.

### Pesquisa global

Implementada a pesquisa no cabeçalho, com acesso por Ctrl/Cmd+K, páginas/trechos do conteúdo principal e backlog. O índice é gerado das próprias fontes editoriais e carregado ao abrir; arquivos históricos, anexos, dados de exemplo e relatórios brutos ficam fora. A seleção revela o grupo correto e leva ao trecho, inclusive na página atual e em fichas recolhidas. No celular, o cabeçalho reúne ícones de pesquisa/tema/menu, e o menu abre sobre a página para preservar a leitura. [Implementação e evidências](../evidence/chama-central-search/README.md). A matriz de conferência factual final permanece pendente.

Pesquisa publicada nos dois domínios, fonte `492ba4074274a129c12e90f578f68ca5bcd104da`, implantação `dpl_3Z4EQqDC3Tnk8re2WTF4T172FCwH`. O artefato e o destino público passaram em 13 verificações e 16 auditorias cada; o índice cobre 74 páginas e 495 entradas com âncoras verificadas. Apps, landing e kit preservados byte a byte. [Publicação e validação](../evidence/chama-central-search/publication.json). A conferência factual final dos apps continua pendente conforme a matriz acima.
