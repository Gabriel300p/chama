# Central · pesquisa global

Pesquisa no cabeçalho, aberta também por Ctrl/Cmd+K, com título, contexto e trecho. Busca páginas e texto editorial atual, incluindo as fichas de backlog. Não indexa anexos, arquivos históricos, fontes integrais brutas, registros operacionais ou exemplos interativos. Não envia consultas a serviços, não guarda histórico pessoal e não adiciona serviços pagos.

## Fontes e funcionamento

O plugin Vite gera um JSON com hash a partir das próprias views editoriais, usando uma projeção SSR restrita ao build. Reutiliza o registro de páginas, JSX, Markdown e dados estruturados; não mantém uma cópia manual do texto. Um adaptador mínimo de localização/link e exclusões explícitas de módulos interativos permitem renderizar a parte editorial sem montar o shell ou executar apps. A extração remove navegação, código bruto, demos e elementos marcados como excluídos; os títulos/IDs das seções são os das próprias páginas. Novas páginas registradas entram automaticamente; falhas de renderização ou cobertura interrompem o build. As fontes observadas invalidam o índice no desenvolvimento.

A busca normaliza maiúsculas/acentos, exige todos os termos, aceita prefixos e trata “IA” como palavra. Títulos de página/seção têm prioridade; empates mantêm a ordem editorial. Mostra até 12 resultados e três por página, com contagem e orientação para refinar. Trechos são calculados somente para os resultados exibidos, e o destaque usa nós de texto seguros. Painel, React Query e JSON são carregados ao abrir; o índice é reutilizado na sessão. O único acréscimo de dependência declarada é React Query na versão 5.101.1 já existente no lockfile.

A seleção aguarda resolução e movimento da rota, abre o ramo da sidebar e leva foco/rolagem à seção. A ação `reveal` permite repetir o resultado na mesma página sem alterar a regra normal de hash/query. Fichas recolhidas abrem nos campos encontrados; seus nomes e âncoras passam a ser compartilhados. Entrada e recarga mantêm os grupos fechados.

No celular, o cabeçalho de 80px mantém logo e três ícones de 48px. O menu abre sobre o conteúdo e preserva a leitura, com fundo inerte e rolagem própria; redimensionar para desktop fecha o menu móvel. O campo recebe foco ao abrir; Escape devolve ao disparador, e a seleção preserva foco no destino. O painel considera viewport baixa e movimento reduzido. A regra `data-disabled` do componente Command foi corrigida para não bloquear cliques em itens habilitados.

## Direção visual e escopo

Referência inspecionada: [home móvel aprovada](../chama-central-cards/home-light-390.png), para logo, cinza, leitura e preservação dos cards neutros. A hierarquia editorial atual da Central fornece verde/creme; laranja permanece nas ações. Capturas do painel nos dois temas e larguras de 320 a 1440px são a verificação visual desta implementação, sem novas referências externas ou escolha global. Não há alteração de ilustrações, apps, API, kit ou endereço público.

## Verificação e publicação

Runners: `tools/quality/central-search.mjs` (interação, foco, relevância, sidebar, teclado, temas, viewport e recuperação de falha) e `tools/quality/central-search-index.mjs` (cobertura das páginas e âncoras reais). Os testes unitários cobrem normalização, relevância, palavra IA, prefixos, múltiplos termos, trechos, diversidade, extração e revelação do menu na mesma página. Tipos/lint/testes dos projetos Docs/UI e fronteiras seguem os comandos nativos.

O [builder isolado](build-public.mjs) exige fonte limpa e base pública inalterada, recompila somente a Central e compara todos os arquivos dos apps e do kit. O projeto técnico permanece `chama-portfolio`, com os dois domínios e proteção existentes. A etapa factual final dos apps continua pendente na [continuidade da entrega](../../entrega-chama/central-consolidacao.md).

## Publicado e conferido

Publicado em [chama-central.vercel.app](https://chama-central.vercel.app), fonte `492ba4074274a129c12e90f578f68ca5bcd104da`, implantação `dpl_3Z4EQqDC3Tnk8re2WTF4T172FCwH`, READY e promovida. O endereço anterior continua servindo os mesmos bytes.

[Recibo](publication.json): 1776 arquivos estáticos conferidos contra os UIDs do provedor, configuração de rotas conferida e 91 respostas HTTPS comparadas ao build. Loja, Entregador, Admin, landing e 151 arquivos do kit foram preservados byte a byte. A proteção `all_except_custom_domains` foi mantida; a etapa protegida foi conferida pelo artefato local e hashes do provedor, sem bypass.

[Artefato exato](artifact-browser.json) e [site público](public-browser.json): 13 verificações agrupadas e 16 auditorias Axe cada, sem violações ou erros de página. [Cobertura](index-coverage.json): 74 páginas e 495 entradas com títulos e âncoras conferidos no DOM real. Dez entradas compostas apenas de título foram eliminadas ao retirar a repetição do título no trecho; a cobertura de páginas continua completa. [Regressão de navegação](navigation-regression.json): 12 verificações e oito auditorias. O runner fecha o menu móvel sobreposto antes de acessar links do conteúdo e o reabre para conferir a expansão, sem forçar cliques através da camada.

[Desenvolvimento](development-freshness.json): alterar e restaurar uma fonte atualiza o índice nas duas etapas. [Teclado e link direto](keyboard-deep-link.json): setas/Enter levam ao trecho e o hash inicial abre uma ficha recolhida. [Endereço anterior e redimensionamento](public-legacy.json): pesquisa funcional e menu móvel fechado ao voltar ao desktop. Tipos/lint, 49 testes Docs/UI, fronteiras e build passaram nos comandos nativos.

Capturas públicas inspecionadas: [desktop](search-desktop.png), [celular claro](search-mobile-light.png), [celular escuro](search-mobile-dark.png) e cabeçalhos [desktop](header-desktop.png)/[móvel](header-mobile.png). O JSON de pesquisa e o painel não são requisitados na entrada da página; são carregados ao abrir. Os tamanhos do índice estão no recibo, sem inferir melhoria equivalente de latência ou benefício operacional.
