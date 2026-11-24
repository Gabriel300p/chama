# Abertura visual da apresentação

`/apresentacao` reúne quatro etapas para conduzir a conversa: desafio, começo do processo, produto e decisões de Gabriel. A entrada Apresentar o case vem antes da preparação e do processo na sidebar. As duas páginas anteriores e seus endereços permanecem disponíveis.

## Direção e referências

A direção existente da Central foi preservada. Foram inspecionadas estas imagens, com contribuições específicas:

- `docs/evidence/chama-central-wefit/live-apresentacao-solucao.png`, SHA-256 `c21bc76fffeba4b7cb91044df20d9f8228866cf8d284a6395776c38a51e2803a`. A apresentação anterior do Chama contribuiu com títulos grandes, pouco texto por etapa e capturas dos três apps.
- `ericsin-home.png`, fonte https://ericsin.com, projeção local do corpus `649fb5b7b24b907fbb622ba7ef65d5c8d4a2db64`, SHA-256 `968ca893f3c2270d5853879fb7ecd0b7f7805d78a2bf517657bee5a16333dc2b`. Contribuição observada: abertura curta com hierarquia tipográfica e vitrine de trabalhos. A tipografia, a paleta e os elementos da marca Chama foram mantidos. A referência é não avaliada por Gabriel; sua disponibilidade local não comprova frescor do site.
- Capturas existentes da Loja, Entregador e Admin, inspecionadas nas respectivas pastas `chama-loja-central` e `chama-engineering-showcases`. A apresentação identifica essas imagens como evolução das interfaces e vincula os apps publicados.

O feedback que motivou a mudança foi o pedido por uma página central mais visual, destinada a mostrar a apresentação. A implementação não representa aprovação posterior de Gabriel ou benefício demonstrado com a banca.

## Materiais e comportamento

As ilustrações são as já aprovadas no Chama. A capa é uma rasterização da primeira página do PDF original, feita com `pdftoppm -f 1 -singlefile -scale-to 900 -png`; não há reconstrução generativa do documento. Os cinco nomes de arquivos correspondem ao commit inicial preservado. As duas falas da etapa de decisões vêm de `docs/presentation/story.json`.

O capítulo visível deriva do hash da URL. Links, recarga e busca podem abrir qualquer etapa. Os quatro textos permanecem disponíveis para a projeção editorial da pesquisa, enquanto somente o capítulo selecionado é mostrado na interface. A navegação usa links nativos com o roteador e estado ativo que inclui o hash; anterior/próximo e indicação 1 de 4 ajudam a conduzir a conversa.

A antiga redireção de `/apresentacao` para a home foi retirada para liberar a nova página. Os endereços antigos dos capítulos continuam redirecionando para a documentação correspondente.

## Validação

Typecheck, lint, 33 testes de docs e build passaram. As fronteiras passaram em 634 arquivos. A revisão React conferiu navegação derivada da URL, ausência de estado duplicado, eventos nos controles, semântica dos links, imagens e movimento reduzido.

O navegador verificou os quatro capítulos em 1440, 390 e 320 px, com uma etapa visível e sem overflow. Foram conferidos URL direta, recarga, anterior/próximo, teclado, busca de capítulo inicialmente oculto, imagens e hash do PDF. Axe A/AA não encontrou violações nos dois temas no cenário examinado. A compatibilidade do endereço antigo de problema foi conferida. Relatório e capturas selecionadas acompanham este registro.

Os artefatos completos e recibos de publicação ficam em `output/chama-apresentacao-visual`, ignorado pelo Git. A publicação atualiza apenas a Central e preserva os apps incorporados por hash. Nenhum registro da API pública foi criado ou alterado para a revisão. Não foi acrescentada dependência ou inferência paga ao produto.
