# Central · avaliação e refatoração

Escopo confirmado por Gabriel: toda a Central, análise e aplicação das refatorações, com capítulo “Central: código e qualidade” em Engenharia e documentação no repositório. Todos os grupos e submenus iniciam fechados em qualquer URL; a escolha manual permanece durante a navegação SPA e é reiniciada ao recarregar, sem storage. A direção visual e as funcionalidades dos apps são preservadas.

## Implementação

O registro de páginas é tipado e separado dos imports de navegador. O router resolve IDs de views em loaders; menu, localização e leitura derivam dos metadados. O catálogo tem resumos únicos e exemplos carregados individualmente. Exports granulares de `@chama/ui` são aditivos; a implementação dos componentes compartilhados não mudou.

Grupos e subseções compartilham o controle de expansão. O shell compõe breadcrumbs e leitura a partir de um seletor puro. A preferência de movimento tem uma assinatura própria compartilhada e também atualiza o alternador de tema. O modo reduzido reutiliza as camadas WebP estáticas; PNGs canônicos continuam como fallback de falha.

Documentos compartilham o separador de seções, preservam código literal e usam identidades por posição. IDs repetidos têm sufixos determinísticos. Nós, raias e saídas dos diagramas são indexados para canvas/detalhe, preservando as conexões dos arquivos históricos. Cache longo é restrito aos assets com nome baseado no conteúdo; HTML, API, kit e metadados mantêm suas políticas.

## Diagnóstico e medições

A [avaliação completa](../../architecture/central-refatoracao.md) apresenta intenção inferida, decisões implícitas, riscos, SOLID proporcional, exemplos antes/depois, complexidade, memória e cache. Não inventa violações de LSP nem atribui pesquisa de usabilidade a testes técnicos.

[Benchmark](benchmark.json), em contextos novos de Chrome no mesmo host: JavaScript inicial total 869.671 → 530.981 bytes; gzip recalculado igualmente 265.586 → 166.548 bytes; imagens no modo reduzido 3.460.087 → 150.010 bytes; assinaturas próprias 79 → 1. O código dos ensaios está em `tools/quality/central-review-benchmark.mjs`. A amostra local antecede o commit final e isso consta no recibo. Os arquivos JS são identificados por seus nomes baseados no conteúdo. Transferência do preview sem compressão não é comparada à transferência da Vercel.

Heap, DOM e módulos foram observados após quatro ciclos no mesmo documento SPA. Crescimento de heap com módulos/caches/histórico não comprova vazamento. Bitmaps/GPU não estão incluídos. O parse era barato (0,02–0,04 ms nos documentos ensaiados em Node) e não foi tratado como gargalo principal. O aviso existente de chunk acima de 500 KB não foi escondido.

## Verificação local

- Tipos e lint de Docs e UI passam. Dez testes de Docs e 22 da biblioteca compartilhada passam; fronteiras passam com 459 arquivos.
- [Leitura](reading.json): 57 destinos, sequência, metadados, teclado, menu móvel, histórico e sete redirects; 17 auditorias Axe sem violações e 22 verificações geométricas.
- [Comportamento](browser.json): início fechado em qualquer URL, oito larguras incluindo 760/761px, dois temas, escolha manual, 20 demos sob demanda, capítulo e downloads, preferência ao vivo e fallback de imagem; oito auditorias sem violações.
- [Acabamento](polish.json): 13 verificações e nove auditorias sem violações; [motion](motion.json): transições, pressão/hover, shell, query/hash, foco, histórico, redirects e exemplos isolados; [backlog](backlog.json): 15 fichas e retorno com grupo, foco e rolagem.
- O runner antigo de motion pressupunha Produto aberto. Foi atualizado para expandir por ação explícita e a reexecução passou.
- Pixels inspecionados: [home recolhida](closed-menu-dark-1440.png), [capítulo no celular](central-light-390.png) e [capítulo desktop](central-dark-1440.png). Os componentes editoriais, tokens e ilustrações existentes foram reutilizados; não houve redesign ou geração paga.

A etapa de publicação parte do artefato público mais recente e compara os apps e o kit byte a byte. A árvore compartilhada com alterações pendentes não foi editada. A revisão factual final do produto continua na continuidade existente.

Antes da publicação, a base avançou para `0a447e60218bb7b22d2c8768f7ea37ff10209c07`, com o preset demonstrativo atualizado e o visual recente do Entregador. Essa revisão foi incorporada por merge. As diferenças documentais são o roteiro da demonstração e fontes/inventário das fichas; tipos, lint e inventário técnico passaram na base integrada. A recuperação de 1234 arquivos partiu da implantação `dpl_HxUyeZiPKnVyoeZubF5tgfxnjHra`, validando cada UID SHA-1. Foram reutilizados 1035 arquivos e baixados 199; todos os assets da raiz têm nome baseado no conteúdo. O builder compara o objeto completo de release antes de gerar o pacote e não recompila os consumidores.

## Publicação verificada · 17 de novembro de 2026

[Central: código e qualidade](https://chama-portfolio.vercel.app/engineering/central) está no domínio permanente. Fonte de execução: `314d9bce68b85ac3765c060e80d73dd35b8166cb`, árvore limpa no build; implantação `dpl_HXD67qLyDhhujvG9dh1Fa2K4MeYr`, estado READY, [promovida à produção](promotion.json). O commit posterior registra estas evidências, sem alterar o artefato publicado. A proteção do endereço de implantação foi preservada; não foi criado bypass de automação.

- [Artefato exato](artifact.json): interação de leitura, três verificações e uma auditoria Axe antes de promover. Os [1331 arquivos estáticos enviados](candidate-readback.json) foram comparados aos UIDs SHA-1 do provedor.
- [Leitura anônima por HTTPS](public-readback.json): 114 respostas com bytes idênticos, incluindo arquivos alterados da Central, entradas dos apps e metadados do kit.
- [Preservação dos consumidores](retained-apps.json): Loja (16 arquivos), Entregador (35), Admin (47), Marca (180) e kit (151) idênticos à base pública mais recente; assets antigos da Central continuam disponíveis para abas abertas. [Release conferido no domínio permanente](public-release.json).
- [Browser público](public-browser.json): seis verificações agrupadas, oito auditorias Axe sem violações e nenhum erro registrado. Inclui as 20 demonstrações sob demanda, grupos fechados em URLs profundas, navegação SPA/histórico, recarga, dois temas, oito larguras, downloads idênticos às fontes e mudança de movimento ao vivo. As três capturas vinculadas acima foram substituídas por capturas desta publicação e inspecionadas visualmente.
- [Headers públicos](public-cache.json): entrada JS com `public, max-age=31536000, immutable`; home, release e manifesto do kit com revalidação. A configuração de API sem cache foi preservada.

[Medição pública final](public-benchmark.json), com a mesma instrumentação da comparação: JavaScript inicial **530.854 bytes**, gzip normalizado **166.519 bytes**, imagens **150.010 bytes** em ambos os modos. Comparando com a base medida, são aproximadamente **39% menos JavaScript** e **96% menos imagens no modo reduzido**, sem afirmar redução equivalente na latência. A única assinatura própria permaneceu em 1 após quatro ciclos SPA; `matchMedia` foi chamado duas vezes. O heap frio reduzido foi 4.166.768 bytes e, após quatro ciclos, 8.606.164 bytes; os limites da interpretação de memória continuam os mesmos. Estes ensaios de bytes e retenção não medem tempo até interagir ou desempenho em dispositivos reais. O relatório baixável no capítulo mantém a comparação local original, explicitamente identificada, sem substituir sua proveniência pelo ensaio público posterior.

Nenhuma dependência ou serviço pago foi acrescentado. A revisão factual final dos apps permanece na [continuidade da entrega](../../entrega-chama/central-consolidacao.md).
