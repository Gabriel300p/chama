# Central · marca e design system

A implementação foi conciliada com a reorganização do monorepo em `e27ca62`: fontes, vetores e tokens pertencem a `@chama/assets`; componentes seguem a separação entre primitivas, forms e composições. O recorte inicial de 12 componentes passou a cobrir os 15 atuais, incluindo Select, Textarea e Field introduzidos na frente de arquitetura.

## Evidências finais

- `checks.json`: 42 páginas, claro/escuro e 1440/390 px; 184 auditorias Axe A/AA na versão integrada, sem violações nem erros de console/HTTP. A contagem inclui 168 combinações página/tema/largura e 16 auditorias de estados interativos, não 184 páginas diferentes.
- `integrated-layout-*-layout-report.json`: navegação direta, imagem realmente decodificada, um main no documento principal, ausência de overflow e auditorias de cada página.
- `integrated-interactions-interaction-report.json`: diálogos, retorno de foco, paginação, assinatura compacta, indicadores, transição de conteúdo, exemplos isolados e seus controles, Select/Textarea/Field, exportação de JSON/CSS e ZIP com hash canônico. Inclui 48 pares de contraste numéricos e igualdade dos tokens escuros com a fonte aprovada.
- `compatibility.json`: builds novos da base atual e da candidata. As capturas das telas iniciais de Loja, Entregador e Admin são idênticas em bytes; estilos amostrados dos componentes compartilhados coincidem. Os três apps não ativam o novo tema. Isso verifica as aberturas amostradas; não constitui pesquisa com usuários nem prova de todos os estados possíveis.
- Três testes de Brand preservam a assinatura padrão, a opção compacta e a composição sem link; validam também a adoção explícita dos vetores aprovados.
- Typecheck, lint, testes de UI, limites de dependências e build dos cinco apps passaram. O build mantém o aviso preexistente de chunk acima de 500 kB.

## Regressão anterior à integração

`pre-integration-checks.json` e os relatórios nativos preservam 298 auditorias aprovadas: os capítulos e componentes, alternância/persistência de tema e storage bloqueado, os 17 diagramas, foco/teclado/zoom/arraste/expansão, alternativas textuais, Input/Status/Feedback e downloads por hash. A integração posterior alterou caminhos, fontes de importação, organização dos componentes e acrescentou três páginas; as 42 páginas e demonstrações interativas foram novamente verificadas na versão integrada.

## Limite da suíte geral dos apps

`apps-smoke.json` registra o roteiro geral adicional. Layout e acessibilidade dos três apps, fluxos de Loja/Entregador e o painel do Admin passaram. Uma asserção de quantidade no Admin esperava seis linhas e encontrou cinco. O mesmo resultado de cinco linhas foi reproduzido na base anterior à mudança, como registra `compatibility.json`; não foi corrigida uma regra de dados ou um teste de operação fora deste escopo. Não se declara a suíte geral dos apps integralmente aprovada.

As capturas de marca e fundamentos foram inspecionadas. Cenas e mockups usam os arquivos de IA já aprovados; não houve nova geração de imagens. O kit 2.1.1 e a landing foram preservados. Contrato e reprodução: [Central · marca e design system](../../entrega-chama/central-marca.md).

## Destino publicado

`live-browser.json` confirma a Central pelo endereço HTTPS Tailscale existente, com TLS validado: oito rotas, fontes reais, troca de tema e recarga, Modal/Escape/retorno de foco, Field/validação e rolagem por teclado da tabela de tokens no celular. `live-files.json` compara os bytes de oito arquivos publicados com o build validado, incluindo os entrypoints e o ZIP canônico. Os novos assets foram copiados antes de substituir o HTML de entrada; os assets anteriores foram preservados para sessões já abertas. O serviço e a configuração Tailscale existentes foram mantidos.
