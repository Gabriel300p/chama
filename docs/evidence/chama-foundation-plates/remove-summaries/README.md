# Retirada dos resumos repetidos · 17/11/2026

Após pedir a volta dos cards do topo, Gabriel esclareceu: “Agora que eu vi que é a mesma informação. Já era assim antes? Se sim pode tirar completamente”. A conferência do Git confirmou o bloco “O essencial” antes do ajuste de cores, na revisão `f42345b`; a última alteração trocara apenas sua apresentação. As informações resumem os conteúdos desenvolvidos nos capítulos.

A correção retira completamente os resumos introdutórios da Central, incluindo a alternativa de `ExpandedPage`, para que ela não apareça após a remoção do resumo principal. São 14 rotas atendidas pelos dois cadastros anteriores. Títulos, descrições, índices, diagramas, textos completos e downloads permanecem. Também sai o resumo da abertura de Marca. Foram removidos o componente privado e os dois cadastros sem consumidores. Esta correção substitui a restauração de aparência solicitada antes da identificação da redundância; não reverte os demais ajustes cromáticos.

Base da main remota: `097733a5c1403ddd3689276d2e5c6735c4e003eb`. Produção anterior: `6743d307d0c0067b00f49b7727061593f86489ff`. Implementação isolada no checkout `chama-restore-top-cards`.

## Publicação conferida

Publicado em https://chama-central.vercel.app/engineering/central, deployment `dpl_BUxB5TSsnDk42xghQWK7nuBsuLeA`, READY, production. A fonte da documentação é `d369325d36f1c4cf3c5f09ed272394f48d8ac77a`, integrada à main. Os 222 arquivos dos apps incorporados foram preservados byte a byte do artefato público `c6e048344a7fd3702ee30038e895a78bc553c241`. `release.json` identifica `updatedApps: [docs]`, a revisão anterior e a revisão dos apps retidos. Nenhuma API foi instalada por esta correção.

Durante a entrega, a main e a produção avançaram em duas frentes paralelas. O código foi conciliado com `b8a3563` e `c6e0483`; a diferença desta correção contra a fonte integrada permanece restrita à remoção de seis arquivos/trechos da documentação, além dos registros. Uma publicação paralela de `c6e0483` sucedeu a primeira promoção desta tarefa e trouxe de volta os resumos. A conferência pública detectou isso; o pacote final foi recomposto com os apps novos de `c6e0483` e a documentação sem resumos. A observação intermediária está preservada em `parallel-publication-observation.json`.

O deployment final foi preparado e conferido antes da promoção. Vinte e seis respostas/assets no domínio público coincidem com o artefato preparado. Foram retidos 876 assets anteriores. A conferência final no navegador verificou as 14 páginas publicadas: nenhum card de resumo repetido, erro JavaScript ou overflow. A página móvel de Produto também foi conferida. `public-browser.json`, `public-readback.json` e `production-mobile.png` vinculam o resultado à versão efetiva.

## Verificações

Typecheck, lint e 27 testes da Central passaram novamente sobre a fonte integrada. Os limites arquiteturais conferiram 613 fontes. O build final da documentação passou; os apps publicados nesta operação são os artefatos existentes, sem recompilação ou alteração por esta correção. Uma execução ampliada de checks foi interrompida externamente; ela não é contabilizada como aprovada. Os checks próprios da Central foram repetidos com sucesso.

A revisão local inicial cobriu as 14 páginas em desktop e três exemplos em celular/tema escuro, sem cards repetidos, erros ou overflow, com conteúdo presente. O índice de seções móvel foi acionado por teclado até `#problema`, cujo destino existe. Após as integrações, cinco páginas representativas, incluindo Regras e Marca, foram conferidas novamente. As capturas desktop de Engenharia e móvel de Produto foram inspecionadas.

A verificação de busca distinguiu o ID dos resumos retirados (`essencial`) dos três títulos editoriais `o-essencial` que pertencem ao texto canônico. Estes continuam como conteúdo principal. O índice final possui 360 trechos; não contém entradas do resumo retirado. Não há imports ou consumidores dos componentes/cadastros apagados. As introduções históricas estão preservadas no Git: `reading-summaries.ts` tinha o mesmo blob `2ddd2b082904d318609663ee228dd2f9e712857d` nas revisões anterior e posterior ao ajuste de cores.

Não foram adicionados dependências ou serviços. As verificações não representam pesquisa de usabilidade ou certificação integral de acessibilidade.
