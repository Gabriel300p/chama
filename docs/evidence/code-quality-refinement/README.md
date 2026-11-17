# Evidências do refinamento de arquitetura

[Verificação](verification.json), [fluxos no navegador](browser.json), [30 capturas](captures.json), [comparação visual](visual-diff.json), [exports e assets](contracts-and-assets.json) e [inventário CSS](css-inventory.json).

| Experiência | Referência | Depois |
| --- | --- | --- |
| Central, 390 px | [Antes](central-before.png) | [Depois](central-after.png) |
| Loja, 1440 px | [Antes](loja-before.png) | [Depois](loja-after.png) |
| Entregador, 768 px | [Antes](courier-before.png) | [Depois](courier-after.png) |

A referência inicial é `912d03e`, consolidada antes da refatoração. As capturas principais têm dimensões iguais em todas as 30 combinações. Loja, Central e histórico da Loja coincidem nas três larguras. Diferenças pequenas de rasterização em bordas arredondadas permanecem nos exemplos de componentes e na Marca; os dados de horário e a janela do gráfico do Admin avançam com a API.

O `fullPage` do Chrome interfere na pintura de uma lista virtualizada: a primeira captura de 768 px tinha espaços que não existiam nas caixas medidas do DOM. Para resolver essa incerteza, o Entregador da referência foi recompilado a partir de `912d03e`, com todos os aliases de packages apontando para essa cópia. Referência e versão atual consumiram a mesma API e foram capturadas na viewport, nas três larguras e três posições de rolagem. As [nove comparações](courier-viewport-diff.json) tiveram zero pixels diferentes acima de 10 por canal. Os [registros](courier-reference-captures.json) não mostram erros de página ou overflow.

As PNGs usam movimento reduzido e relógio do navegador fixado em `2026-11-17T13:39:00Z`. O cabeçalho HTTP Date e os horários das fixtures não foram simulados. A comparação usa diferença máxima de canal maior que 10; isso não é uma certificação de identidade visual em todos os navegadores ou estados.

Os 202 testes Vitest cobrem os 12 projetos que possuem essa suíte, incluindo serviços, revisão de recurso, idempotência, duplicidade, retomada, relógio, foco e interações. Cinco testes Node exercitam violações das novas regras de arquitetura. O navegador percorreu os builds locais: reset confirmado, formulário/máscara/revisão, envio HTTP/SSE, filtros e CSV das colunas visíveis, confirmação por teclado, foco, configurações, rotas/tema, downloads e recursos PWA.

`runtimeUsed` registra o bundle de API que efetivamente respondeu ao navegador. Ele foi construído durante a implementação e por isso registra `sourceDirty: true`. A revisão `codeRevision` contém a implementação concluída; o hash do bundle pode ser conferido em `output/api/release.json`. Não houve publicação nem reinício de serviços existentes. Não houve validação física de push, pesquisa com usuários ou medição demonstrando ganho de desempenho.
