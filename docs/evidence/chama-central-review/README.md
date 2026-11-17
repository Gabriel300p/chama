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
