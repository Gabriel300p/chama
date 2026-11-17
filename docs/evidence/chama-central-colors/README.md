# Central · verde, creme e papéis da cor

Pedido de Gabriel: “Use mais do verde e do creme de forma consciente. Deixe laranja apenas para links e botões”. Escopo: a interface da Central do Produto. A direção visual, a estrutura, os apps e os arquivos oficiais de marca são preservados.

## Papéis implementados

- **Verde:** títulos no tema claro, identificação de seções, números de etapas, ícones de navegação/conteúdo, réguas de espaço, contexto dos diagramas e áreas de apoio. Sálvia fornece contraste no escuro. Foco e seleção de texto mantêm contraste com os fundos.
- **Creme:** superfícies dos cards de entrada e dos resumos no claro; títulos e conteúdo sobre painéis verde-escuros no escuro. A base cinza escolhida anteriormente continua sustentando a página, com cor concentrada nos agrupamentos.
- **Laranja:** links e botões, incluindo a landing no rodapé e as ações dos cards. Acentos decorativos deixam de reutilizar o token da ação. Alertas conservam seu significado semântico; logos, ilustrações e amostras oficiais conservam suas cores. Os botões desenhados em conceitos de interface continuam sendo representações de ações.

Seis tokens editoriais da Central, com valores por tema, separam conteúdo, superfície, texto, texto secundário, borda e apoio. Classes Tailwind aplicam esses papéis; os tokens da marca e o tema compartilhado da biblioteca não foram reescritos. O capítulo de fundamentos explica a distribuição atual de cores.

## Referências e inspeção

As [referências inspecionadas, contribuições e hashes](references.json) pertencem ao próprio projeto: paleta e assinaturas oficiais, landing e Central anterior, revisão pública `66c737cb3c42bfe79fda2a9e2951fb61ce076ae0`. A paleta fornece teal `#134E4A`, sálvia `#A7C4B5` e creme `#FEF3C7`; a estrutura e as imagens existentes orientam a aplicação. As capturas mostram o que foi efetivamente inspecionado. Não houve escolha de outra direção, geração de imagens ou contratação de análise paga.

O corpus local foi consultado na revisão `649fb5b7b24b907fbb622ba7ef65d5c8d4a2db64`, sem uma referência de mercado selecionada para esta mudança pontual. Essa revisão é uma observação local, sem afirmar frescor remoto. O feedback acima pertence à Central; não define preferência global nem aprovação antecipada do resultado.

## Verificação local

[174 verificações de cor/geometria](local-colors.json): as 73 páginas nos dois temas, mais os capítulos selecionados em desktop e celular. O runner analisa cores computadas de texto, fundo e SVG, distingue ações de conteúdo e preserva amostras de paleta/arte canônica. Não encontrou uso das cores laranja de ação/link fora desses papéis. As 28 auditorias Axe não encontraram violações; o browser não registrou exceções ou overflow nas amostras.

A [primeira passagem](initial-colors.json) identificou sete barras da escala de espaçamento ainda usando o token de ação; foram convertidas para verde. O botão ilustrativo “Solicitar contato” foi identificado explicitamente como ação do conceito. O recibo inicial tem `passed: false`; não substitui o ensaio posterior corrigido. O runner versionado também permite selecionar o estado `accent` do indicador e executar somente os capítulos para conferência no destino público.

Tipos/lint de Docs, dez testes existentes, fronteiras e build passam. A revisão React manteve props, interação, estado, carregamento e preferência de movimento; as mudanças de componentes são de apresentação. Inspeção visual: [home clara](home-light-1440.png), [home escura](home-dark-1440.png) e [resumo no celular](central-light-390.png). Não se atribui pesquisa de usabilidade ou benefício operacional às verificações técnicas.

## Publicação

O [builder](build-public.mjs) parte do artefato público verificado acima, exige árvore limpa e release ainda idêntico à base, recompila somente a Central e compara todos os arquivos de Loja, Entregador, Admin, Marca e kit. Mantém os assets anteriores.

### Resultado público

Publicado em [chama-central.vercel.app](https://chama-central.vercel.app), com o endereço anterior ativo. Fonte `b0094d21a5f4814c32536d966fba9aef6d7b98e6`, árvore limpa no build; implantação `dpl_9fsYKNCgDze1TgqVfxxLj5cLvnyN`, READY e [promovida à produção](promotion.json). Este registro posterior não altera o runtime.

- [Cores do artefato exato](artifact-colors.json): 28 verificações e 28 auditorias Axe, incluindo o indicador selecionado no tom `accent`, sem laranja decorativo, overflow ou violações. [Leitura e interação](artifact-reading.json): três verificações e uma auditoria antes de promover.
- [Upload](candidate-readback.json): todos os 1512 arquivos estáticos coincidem com os UIDs de conteúdo do provedor. [Consumidores preservados](retained-apps.json): Loja 16, Entregador 35, Admin 47, Marca 180 e kit 151 arquivos idênticos à base.
- [Readback anônimo](public-readback.json): 106 respostas HTTPS comparadas aos bytes esperados. [Dois domínios](public-domains.json): revisão fonte correta, home idêntica ao build e 16 respostas de rotas/headers. Cache imutável de JS/CSS e revalidação de HTML/metadados preservados.
- [Browser público](public-colors.json): 28 verificações e 28 auditorias Axe nos capítulos selecionados, em 390/1440px e nos dois temas; nenhum erro ou uso das cores laranja fora das ações/amostras previstas. O estado `accent` do indicador também foi selecionado. A inspeção de todas as 73 páginas permanece no ensaio local completo, separado desta amostra pública.
- Capturas públicas inspecionadas: [home escura](public-home-dark-1440.png) e [home clara no celular](public-home-light-390.png). Tipografia, dimensões e estrutura existentes foram preservadas; o contraste e a distribuição de cor mudaram.

A proteção de deploys não foi alterada, e não foi criado bypass. Não houve novas dependências ou serviços contratados. A [continuidade da entrega](../../entrega-chama/central-consolidacao.md) mantém a revisão factual final dos apps pendente.
