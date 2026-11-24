# Apresentação como case contínuo

Rota preservada em `/apresentacao`, na seção Apresentação da sidebar. O pedido de Gabriel foi ampliar o conteúdo e permitir uma apresentação mais livre que o modelo de PowerPoint. O conteúdo agora é percorrido por rolagem, com índice fixo e nove âncoras. As quatro âncoras anteriores permanecem acessíveis. Não há navegação anterior/próximo nem conteúdo oculto por capítulo.

## Conteúdo e fontes

- Problema e necessidades de Loja, Entregador e Operação a partir dos requisitos e regras do desafio.
- PDF original, capa extraída e cinco Markdown iniciais preservados, vinculados à página de processo.
- Seis marcos de construção a partir de `docs/presentation/story.json`, com links para os commits originais. MVP e evoluções posteriores aparecem separados.
- Jornada funcional e três capturas históricas ampliáveis, com links para os apps publicados.
- Decisões sobre atendimento, finalização/reabertura, hierarquia do detalhe e papéis dos telefones, sustentadas em `regras.md` e nas conversas selecionadas.
- Marca e componentes usando o logo, tokens e fontes canônicos do package de assets.
- Participação da IA e revisão humana a partir de `docs/engineering/ai.md`, incluindo tentativas corrigidas. Não são atribuídos modelos, economia ou benefícios sem comprovação.
- Arquitetura baseada em `docs/architecture/README.md`: contratos, consultas, HTTP/SSE e memória compartilhada, com seus limites.
- Próximos aprendizados tratados como propostas de validação, métricas e preparação de piloto, sem metas ou impacto operacional inventados.

## Referências visuais inspecionadas

- `docs/evidence/chama-apresentacao-visual/abertura.png`, SHA-256 `469d0102406aec61e59ad58d02db1a9564ddf9d488a37a049d5ae4c4ffcc90e2`. Contribuição: identidade, ilustrações, hierarquia tipográfica e paleta da Central anterior. A restrição de quatro etapas foi revista pelo pedido atual.
- `docs/evidence/chama-central-wefit/live-apresentacao-marca.png`, SHA-256 `4eaa5711d491ec13a87cc97ae94a56e751a9a9c9f0c41859be022dfdbcec5086`. Contribuição: relação entre elementos visuais da marca e a explicação das escolhas. O novo case utiliza o vetor oficial e seus tokens, sem novas imagens geradas.

O feedback explícito aplica-se à apresentação do Chama. A implementação não foi marcada como aprovada por Gabriel nem como testada com a banca.

## Implementação e verificação

A página usa composição estática por seções e âncoras nativas. As capturas ampliadas reutilizam o Dialog da UI, com descrição, fechamento por Escape, controle de 44 px e retorno de foco. Capa, screenshots, logo e ilustrações são materiais existentes. Não há novas dependências ou chamadas pagas de inferência.

O relatório de navegador e as capturas selecionadas acompanham este registro. Os artefatos completos, saídas dos checks e recibos de publicação ficam em `output/chama-case-completo`, ignorado pelo Git. A publicação atualiza somente a Central e preserva os apps incorporados por hash. A revisão não altera o estado da API pública.

A revisão de navegador conferiu nove seções visíveis em 1440, 390 e 320 px, âncoras por teclado, recarga e endereços anteriores, destinos dos links internos, PDF por SHA-256 e busca pela nova arquitetura. As três capturas abrem pelo teclado, fecham por Escape e devolvem o foco ao controle de origem. A galeria foi conferida em 320 × 740 px. Axe A/AA não encontrou violações no case em claro/escuro nem no diálogo examinado. Typecheck, lint e build passaram; a confirmação final do runner reutilizou os resultados já concluídos no cache do Nx.

Os 33 testes existentes de docs passaram na execução final. As fronteiras arquiteturais passaram em 639 arquivos. Os controles da galeria, a navegação nativa, a composição sem estado duplicado e o uso dos componentes acessíveis existentes foram revistos segundo a checklist React.

Checks técnicos e inspeção visual descrevem os cenários examinados. Compreensão por usuários e impacto no processo seletivo permanecem não medidos.
