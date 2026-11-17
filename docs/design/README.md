# Chama · direção aprovada para a revisão

## Solicitante · revisão escura de 16/11/2026

Direção solicitada por Gabriel e plano aprovado para atualizar o app atual da loja: top bar, formulário maior à esquerda, solicitações à direita e passo a passo da primeira versão quando não houver pendências. Interface sóbria, com cuidado de composição inspirado na Apple, laranja predominante, teal de apoio e glow localizado. Esta revisão substitui a direção clara somente em `apps/loja`; entregador e admin preservam a direção anterior descrita abaixo.

- Fonte de identidade: [brand kit 2.1](../brand/README.md), [tokens escuros](../../packages/assets/src/tokens/ui-dark.json) e SVG horizontal reverso refinado. Logo em contornos, nunca redigitado.
- Referências com pixels inspecionados: [guia escuro](../brand/README.md) para hierarquia, contraste e superfícies; [refinamento C](../brand/README.md) para chama arredondada e abertura transparente; [captura anterior da loja](../evidence/chama-requester-fields/desktop.png) para distribuição funcional. Fontes locais observadas na base `a9bcfc2972389503f8b89ca2ac0489c63e38e812`; aprovação da nova direção vem desta conversa.
- Fundo #121212; superfícies #1C1C1C/#242424; texto #F5F5F5/#B5B5B5; ação #EA580C com texto #121212. Teal #134E4A no apoio; cores semânticas do kit preservadas. Bricolage Grotesque 550 nos títulos, Manrope na leitura.
- Refatoração atual: top bar compacta, cabeçalho sem eyebrow redundante, formulário direto e lista com rolagem no desktop. Nome/telefone mantidos apenas na sessão e por loja; detalhe e duplicidade em diálogos.
- Top bar de 76px no desktop, conteúdo útil de até 1200px, colunas 60/40 com intervalo de 32px. Abaixo de 900px, formulário seguido pelo acompanhamento; abaixo de 600px, navegação em segunda linha.
- Glow laranja discreto na ação principal e foco de campos; halo teal apenas na ilustração vazia. Sem pulsação contínua ou animações de entrada em cascata. Preferência de movimento reduzido preservada.
- Todas as pendências, das mais recentes para as mais antigas. Com zero pendências, explicação “Você chama / O entregador recebe / A conversa se resolve”, inclusive se houver conversas anteriores no histórico. Primeiro envio substitui a explicação pela lista.
- Tema importado apenas pela entrada da loja e aplicado no documento para cobrir os portais de diálogo. Nenhum contrato de API, modelo de dados ou tema compartilhado foi alterado. Controles com mínimo de 48px, limites funcionais e foco visível.
- Refinamento solicitado em 16/11: “Tire esse tanto de borda. Deixe mais clean”. Escopo: área do solicitante do Chama. Removidos contornos dos painéis, divisórias da lista e do resumo de contato, molduras dos ícones e bordas decorativas de histórico/diálogos. Formulário em superfície sem sombra, acompanhamento aberto sobre o fundo; agrupamento por espaço. Bordas funcionais de campos e ações secundárias, foco e indicação da navegação ativa preservados.
- Ajuste posterior do solicitante: removidos o título “Um novo chama”, o subtítulo e o ícone de abertura do formulário. “Aguardando retorno” volta a ter superfície #1C1C1C sem contorno. Inputs, textarea e select usam preenchimento #292929 sem bordas em repouso; foco por outline e erro por mensagem/realce de estado. Esta revisão substitui a decisão anterior de manter bordas nos campos.

## Solicitante · tabela e toasts de 16/11/2026

A revisão seguinte do solicitante mantém a top bar, as duas superfícies sem contornos e os campos preenchidos sem borda. O histórico passa a usar tabela com cabeçalhos ordenáveis no desktop e cartões no celular; filtros têm rótulos, chips removíveis e ações neutras de colunas/exportação. O sucesso usa toast no canto superior direito, com ícone semântico, identificação do pedido e ação para abrir o modal, sem mover o foco ao surgir. A referência de composição é a família de toasts da B-Boss; cores, fontes, superfícies e movimento reduzido continuam Chama. Detalhes ocultam o identificador técnico, formatam telefone e organizam mensagem/atividade por espaço. Esta decisão é específica do solicitante; os componentes compartilhados não impõem uma migração ao admin.

## Direção anterior · entregador e admin

Substituiu a direção do piloto e a primeira composição escura Nx. Plano anterior aprovado pelo usuário: interface clara, acolhedora, Manrope, texto grafite, ação coral; voz descontraída e movimento fluido.

## Tokens
Fundo #F7F8FA; superfície #FFFFFF; texto #20252B; secundário #596273; ação #F16B50 com texto #20252B; borda #E4E7EC; verde reservado à confirmação e vermelho a erros. Corpo 16px, secundário 14px, títulos 22–28px. Manrope local. Escala de espaço 4/8/12/16/24/32/48. Contenção por alinhamento e espaço, evitando caixas aninhadas.

## Primeira tela por público
Loja: cabeçalho com navegação simples, título Pedir retorno, formulário em superfície branca e lista secundária de até três pendências. Referência e mensagem visíveis; telefone resumido com Alterar.
Entregador: nome e contexto curtos, referência e mensagem como leitura principal, ligar e confirmar. A assinatura de movimento é a lista inferior contínua que acompanha o gesto e permanece visível.
Admin: navegação lateral clara, título/seleção de período, faixa de indicadores, gráfico de volume e distribuição por loja, atividade recente. Tabela em página própria.

## Movimento
Resposta de toque 120ms; mudanças de estado 180–220ms ease-out; painel Vaul 320ms com sua física, sem Framer Motion controlando o mesmo transform. Sem animações em cascata para toda página. Movimento reduzido remove deslocamentos.

## Critérios
Texto e placeholders ≥4.5:1; áreas de toque ≥44px; teclado e foco preservados; ações não cobertas pelo painel em 360×740 no cenário padrão. Mensagens longas continuam completas e roláveis.

## Origem
B-Boss: composição de componentes, shell, primitives e padrões de redução de movimento. Origens das skills em .agents/skills/sources.json. Os tokens e a tipografia acima descrevem a interface Nx atual, que mantém sua identidade provisória. A marca final escolhida é C — Assinatura, documentada em docs/brand/README.md. Esta revisão entrega somente o kit; sua implementação nos apps será uma etapa separada.

## Marca final · direção C

Gabriel escolheu a proposta C da rodada 06 com “Gostei da C.”. A assinatura é “chama” em caixa baixa, com chama orgânica vertical e dois “a” desenhados para o letreiro. Usar os vetores de packages/assets/src/logos, sem reconstruir o logo digitando a fonte.

Paleta: laranja #EA580C principal, teal #134E4A de apoio, sálvia #A7C4B5, creme #FEF3C7, slate #334155 e navy #0F172A. Laranja-luz #F5A261 somente na camada da chama. Cores chapadas, sem degradê. Para futura aplicação: Bricolage Grotesque 650–680 / opsz 24 nos títulos e Manrope nos textos de leitura; os “a” do logo não alteram a fonte distribuída.

Proteção externa: ¼ da altura visível da chama. Mínimos de largura: símbolo uma cor 16 px, símbolo colorido 32 px, horizontal 120 px, vertical 100 px. Guia, versões, contraste, impressão e referências estão em docs/brand/README.md. A escolha não determina migração automática dos apps nem substitui as cores semânticas de estados.

## Landing da marca · React · 16/11/2026

`apps/marca` porta o case aprovado, sem nova direção visual: hero escura com ciclista, lojista na seção seguinte, mockups anteriores restaurados, logo refinado e tipografia Bricolage/Manrope. Fontes de verdade em `packages/assets/src` e composição em `apps/marca/src`. Referências com pixels inspecionados nesta migração: `brand/case/previews/opening.png` (composição aprovada, hierarquia e enquadramento da bike) e o quadro público de Tempo já selecionado no [registro do case](../brand/README.md) (fotografia de ação enquadrada e respiro). O feedback é específico da landing Chama. A conferência de fidelidade compara o case e o app nas mesmas cinco larguras, além de capturas desktop/mobile. A adaptação da Central do Produto aguarda conversa de escopo.



## Central do Produto · marca e temas · 16/11/2026

Plano alinhado com Gabriel: atualizar a Central, manter claro e escuro, organizar a marca em capítulos, evoluir a estrutura existente e cobrir os 12 componentes atuais. O tema escuro segue o kit aprovado. O claro é neutro, com #F7F7F7/#FFFFFF/#EFEFEF, texto #171717/#525252, ação laranja #EA580C com rótulo escuro e teal de apoio. Bricolage Grotesque 550 nos títulos; Manrope na leitura. Links e cores semânticas têm papéis e contrastes próprios. Referências inspecionadas: composição documentada da Central e `docs/brand/case/previews/dark-guide.png`. A preferência é específica desta Central.

A implementação reutilizável fica em `@chama/ui/brand-theme.css`, ativada por `data-chama-theme`; Brand oferece a variante opcional `approved`. Os padrões anteriores continuam ativos nos apps até uma migração própria. A regra anterior de apenas tema escuro continua válida para a landing da marca. [Contrato, manutenção e validação da Central](../entrega-chama/central-marca.md).

## Admin · dashboard e contatos · 16/11/2026

Esta revisão substitui a direção clara anterior somente em `apps/admin`. A identidade é a brand Chama C — Assinatura, com vetores e tokens canônicos de `@chama/assets`: base grafite, superfícies em dois níveis, laranja nas ações e navegação ativa, teal de apoio, Bricolage Grotesque nos títulos e Manrope no corpo. Os indicadores e gráficos não usam cores ou regras da B-Boss.

Gabriel definiu: “Nada de aparencia especifica da B-Boss. Já temos a brand da chama”, confirmou o guia escuro atual, escolheu consulta completa de contatos, pendências de todos os períodos e detalhe em diálogo central. B-Boss é referência de arquitetura e comportamento: `app/features/shared`, shell com navegação recolhível, tabela controlada, paginação e cards no celular. A revisão de referência é `Gabriel300p/bboss@c88dee28c0b56e6f3fb91a08c1dbac6319ac37f6`, confirmada no remoto durante o planejamento.

Referências com pixels inspecionados: [guia escuro do Chama](../brand/README.md), para hierarquia, papéis das cores e superfícies; [solicitante atual](../evidence/chama-requester-fields/desktop.png), para aplicação da identidade e agrupamento sem contornos decorativos. A captura local da B-Boss `bboss-portfolio-kit-artifacts-20261110/captures/corrected/management-raw.png` foi inspecionada somente para composição e alcance do shell, sem adoção de aparência. O corpus Pandora foi consultado no planejamento; nenhuma direção de mercado adicional foi selecionada. O feedback acima aplica-se ao Admin Chama.

Dashboard: quatro indicadores, volume, distribuição por loja, pendências mais antigas e atividade recente. O período governa indicadores e gráficos; o bloco de pendências identifica explicitamente seu alcance global. Tabela: filtros rotulados, ordenação, paginação e detalhes sem perder consulta ou foco. Desktop mantém navegação lateral; celular usa menu modal e cards. Movimento curto e preferência de movimento reduzido preservados. [Registro de entrega e validação](../entrega-chama/admin-v1.md).

## Admin · configurações de operação e tabela · 16/11/2026

A configuração preserva a direção escura do Admin: os mesmos tokens, fontes, superfícies e diálogo central. Referências recuperadas e novamente inspecionadas: `docs/evidence/admin-v1/dashboard-desktop.png`, para shell, hierarquia e espaçamento; `docs/brand/case/previews/dark-guide.png`, para papéis das cores, contraste e campos. Não foi adotada outra direção estética.

Gabriel escolheu Operação e Tabela, motivo obrigatório em texto livre para pausar, tempo de atenção único para toda a operação (15 minutos iniciais), preferências de visualização persistidas no navegador e aplicação por Salvar/Descartar. Configurações possui abas Operação/Tabela, sem substituir a navegação principal; os rascunhos são preservados ao alternar abas. A disponibilidade e seus motivos ficam no mock do Admin, e a tela explica seu alcance. O tempo configurado produz um sinal de atenção com ícone/texto no dashboard, tabela e cards, sem mudar atendimento.

Loja/contato, entregador e espera podem ser ocultados. Pedido/data, situação e detalhes continuam presentes. Densidade confortável/compacta mantém os controles utilizáveis. Preferências locais afetam também os cards no celular. As evidências desta rodada ficam em `docs/evidence/admin-settings`; o registro funcional continua na [entrega do Admin](../entrega-chama/admin-v1.md).

## Central · apresentação WeFit · 16/11/2026

Gabriel escolheu revisar toda a Central com direção editorial da marca aprovada, mantendo claro e escuro. Home apresenta interfaces reais; uma trilha própria organiza problema, decisões, solução, identidade, construção com IA e evidências. A duração de 12 minutos é sugestão dentro dos 10–15 minutos escolhidos. A consulta detalhada continua por capítulos e as URLs anteriores são preservadas.

Referências reutilizadas e inspecionadas: guia escuro aprovado para papéis de cor e hierarquia; capturas da Central para navegação e leitura; capturas reais dos três apps em `docs/evidence/chama-shared-service` para a narrativa da implementação. Foto da lojista e mockup de celular vêm dos assets de IA já aprovados. Títulos expressivos, largura de leitura controlada, espaço e imagens substituem densidade na abertura; tabelas e diagramas continuam disponíveis no aprofundamento. Índice recolhível depois da abertura no celular. Laranja pontual, teal de apoio, Bricolage/Manrope e preferência de tema existentes preservados.

Esta decisão vale para a Central do Chama. Não redesenha os apps, a landing ou o símbolo. Acesso externo à banca fica para etapa posterior à revisão pelo Tailscale. [Contrato da revisão](../entrega-chama/central-wefit.md).
## Solicitante · componentes originais B-Boss · 16/11/2026

Correção aprovada: usar as implementações originais da família CRUD/filtros/toast, mantendo a direção escura Chama escolhida acima. O guia escuro já inspecionado contribui com superfícies, tipografia e contraste; a B-Boss em c88dee28 contribui com composição controlada, ordenação ASC/DESC, paginação numerada, filtros pesquisáveis com seleção e cartões expansíveis. Não estabelece uma nova direção de marca. O admin permanece fora da migração. [Origem e adaptações](../../packages/ui/REUSE.md).

## Home da Central · cards 3D · 16/11/2026

Gabriel pediu uma ilustração 3D por app na home, citando o estado vazio do Entregador: “tem um que eu gostei muito”. Escolheu reutilizar exatamente o capacete com café, seguir sua paleta, usar três cards equivalentes e representar Loja/Operação por fachada e monitor.

A referência inspecionada foi `empty-3d.png` da frente paralela do Entregador: formas arredondadas, textura fosca, luz suave, teal/sálvia/creme/grafite e pequeno detalhe laranja. O capacete foi copiado sem alteração; as duas cenas novas foram geradas usando essa imagem como referência de materiais, luz e composição. Os PNGs transparentes são canônicos em `packages/assets/src/illustrations/apps`, com origem e hashes registrados. A geração implementa a direção escolhida; não equivale a aprovação das novas imagens por Gabriel.

A home usa superfícies neutras, sem contornos decorativos, imagens completas em escala equivalente, texto HTML e acesso direto aos apps. Três colunas a partir de 1024px; abaixo, sequência vertical. O roteiro mantém as capturas reais do produto, e os acessos repetidos na home foram consolidados nos cards. A decisão vale para esta home; não redesenha os apps nem o brand kit. [Recorte e evidências](../entrega-chama/central-home-3d.md).

## Admin · adoção dos componentes compartilhados · 16/11/2026

Gabriel escolheu sincronizar as worktrees antes da adoção; usar a interação da B-Boss nos filtros, seleção única por filtro, tabela de consulta completa sem ações em massa e CSV de todos os resultados filtrados/ordenados conforme colunas visíveis. Pausas/atenção e preferências anteriores foram preservadas. A biblioteca é entregue pela frente de componentes; o Admin a consome diretamente.

A captura anterior da consulta orientou shell, tipografia e papéis de cor; a implementação portável da B-Boss orientou popovers pesquisáveis, chips, cabeçalhos ASC/DESC, páginas numeradas e cards expansíveis. Não foi escolhida outra direção estética. Foram revistos os pixels da consulta anterior, da biblioteca já renderizada e das capturas finais de consulta compartilhada, popover e cards. Origem/hashes e evidências estão na [consolidação do Admin](../evidence/admin-consolidation/verification.json).

## Central · revisão dos objetos 3D e acesso à marca · 16/11/2026

Gabriel confirmou a alternativa antes recomendada: sacola e terminal para Loja; prancheta com cartões de status e gráfico para Operação. Essa escolha substitui fachada e monitor na home. A referência do capacete/café foi novamente inspecionada e preserva os materiais foscos, volumes arredondados, luz suave e paleta das novas cenas. Os arquivos v2 usam transparência e mantêm a escala e os cards existentes. Capturas finais do desktop e celular foram inspecionadas nos destinos publicados; a geração ainda não representa aprovação visual das novas imagens por Gabriel.

O h1 da visão geral passa a “O bairro chama.”, vindo da hero aprovada. O menu e o capítulo de identidade oferecem a landing em nova aba; no portfólio público ela é o app React existente em `/marca/`. [Decisão e implementação](../entrega-chama/central-home-3d.md), [imagens, verificações e publicação](../brand/README.md#histórico-preservado).

Correção seguinte de Gabriel: “O bairro” e “chama.” em duas linhas, com “A conversa começa.” abaixo. O acesso à landing ganha um botão contornado na própria hero e destaque de superfície/borda no menu, preservando a hierarquia editorial existente. [Verificação publicada](../brand/README.md#histórico-preservado).

Direção atual, após novo pedido: “O bairro chama.” inteiro em uma linha. A hero usa os pesos reais da landing (500 no título, 450 na frase de apoio), com eixo óptico e espaçamentos conferidos no navegador. O tamanho se adapta até 320px. O botão destacado permanece. [Comparação tipográfica e publicação](../brand/README.md#histórico-preservado).

## Central · movimento da marca e ilustrações · 16/11/2026

Gabriel escolheu reunir quatro variações web do logo no grupo Marca da Central, junto ao kit: intro de 3s, loading em loop de 1,6s, encerramento de 2s e social de 3s. Direção sutil e acolhedora, sem áudio nem exportações de vídeo. Uma intro do cabeçalho toca no primeiro acesso da sessão da aba, sem bloquear a navegação. A versão social alterna entre composição quadrada com assinatura horizontal e vertical com assinatura vertical oficial.

As ilustrações usam peças separadas e progresso vinculado à rolagem, reversível ao subir: sacola/terminal, capacete/café e prancheta/cartão. Deslocamentos de 8–16px e inclinações até 4°, menores no celular; nenhum scroll preso. Os vetores aprovados mantêm geometria e cores; as camadas raster preservam materiais e enquadramento, com reconstrução localizada das áreas encobertas. Os originais permanecem como alternativa estática. Movimento reduzido interrompe a execução automática, inclusive quando a configuração muda com a página aberta; a galeria aceita reprodução manual.

Referências inspecionadas: `docs/evidence/chama-central-motion/dark-1440.png` para a composição da home e os cards; `docs/brand/case/previews/brand.png` para assinatura, paleta e espaço de proteção; os três PNGs canônicos para materiais, luz e registro das camadas. Capturas de início, meio e repouso, desktop/celular e os dois temas foram inspecionadas. A validação comprova os cenários executados, sem afirmar nova aprovação estética ou benefício de uso medido. [Entrega e evidências](../brand/README.md#histórico-preservado).

## Guia de marca final · 16/11/2026

Direção escolhida por Gabriel: IBM Design Language + Dropbox Brand Guidelines. Índice persistente e capítulos temáticos (IBM); exemplos amplos e regras curtas junto às imagens (Dropbox). Mantidas a paleta, tipografia e assinatura aprovadas. A Central agrupa visão geral, identidade visual, expressão, aplicações, arquivos e evolução; a galeria de movimento pertence ao contexto de expressão. Quatro marcos visuais substituem o diário técnico na consulta da marca. A landing independente mantém a composição aprovada. [Referências inspecionadas e decisões](../brand/EVOLUCAO.md). As capturas e caminhos históricos citados acima são recuperáveis pela referência Git indicada em [Marca](../brand/README.md).

## Backlog · mosaico editorial · 16/11/2026

Escopo do feedback: somente o backlog do Chama. Gabriel rejeitou a apresentação textual inicial com “Não gostei dessa visualização”, pediu referências e brainstorm e escolheu apresentar a visão futura com mais força visual. Confirmou galeria dentro da Central, conceitos de interface, fichas em modal central e demais itens em grupos secundários. Após revisar as propostas por HTTPS, decidiu “Gostei do mosaico” e escolheu “Conceitos visuais com movimento sutil: pequenos efeitos de destaque, sem simular um fluxo completo”.

Direção: abertura curta “O próximo capítulo do Chama.”, mosaico com chat amplo, apoio humano ao lado e confirmação bilateral/perfil/temas abaixo. O tamanho do chat é destaque editorial, não prioridade. Conceitos são ilustrações de interfaces futuras, sem ações de negócio ou definição do papel da IA. Conteúdo integral das 15 fichas permanece acessível em modal; outras oportunidades, validação, operação e histórico ficam em grupos compactos. Cabeçalho, navegação, temas, Bricolage/Manrope e semântica de cores existentes preservados.

Referência escolhida e inspecionada: `docs/evidence/chama-backlog-mosaic/selected-reference.png`, SHA-256 `0d4af9e0bf9b9d67caeaac5607afe755240b20c4775cc5354f8500c9f39325d0`. Origem: estudo “Mosaico editorial” da comparação HTTPS, deployment `dpl_AF8s3oc3PWr1NBiB2kQ6tUm45ADP`. Contribuições: assimetria, relação texto/miniinterface, hierarquia e agrupamento por superfícies sem contornos decorativos. A imagem estática não prova movimento. Transições de 300ms para deslocamento/rotação no hover/foco são escolha de implementação, sem repetição automática e respeitando redução de movimento, inclusive ao alterar a preferência com a página aberta.

Referências de mercado previamente inspecionadas no brainstorm: Motion+ para demonstração visual antes de explicação; SafeStep para tela acompanhada de texto curto; Kizupi para blocos compactos. Elas não substituem a identidade do Chama nem definem preferência global. Não houve nova geração de imagem ou biblioteca. As duas superfícies fixas na miniatura de temas são uma ilustração intencional de claro/escuro; o restante acompanha os tokens da Central.


## Backlog · páginas de conceitos · 16/11/2026

Revisão do feedback, limitada ao backlog do Chama: Gabriel manteve a aprovação do mosaico (“Ficou ótimo”), mas rejeitou o detalhe em “um modal sem graça só com texto”. Pediu uma página específica por tela, com mais apelo, e corrigiu a largura maior que breadcrumb e footer. O plano aprovado cobre todas as 15 fichas, com cenas amplas e próprias; as cinco evoluções principais continuam liderando a galeria.

Referência recuperada e inspecionada: `docs/evidence/chama-backlog-mosaic/selected-reference.png`, SHA-256 `0d4af9e0bf9b9d67caeaac5607afe755240b20c4775cc5354f8500c9f39325d0`. Contribui com hierarquia editorial, miniinterfaces e agrupamento. Motion+ continua como princípio de mostrar o conceito antes da explicação; SafeStep contribui com cena acompanhada de texto curto. O novo detalhe amplia esses princípios com uma interface específica por assunto. A referência estática não estabelece movimento.

Galeria e páginas usam o mesmo limite de 1100px do shell. Rotas próprias, breadcrumb, item pai ativo e leitura anterior/próxima substituem o modal. A ficha canônica fica recolhível como apoio; situações atuais, hipóteses e validações permanecem explícitas. O retorno preserva grupo, rolagem e foco. A direção aprovada de movimento sutil no mosaico permanece, com redução de movimento respeitada. Nenhum novo asset pago, biblioteca ou serviço. [Implementação e evidências](../evidence/chama-backlog-pages/README.md).


## Central · leitura em camadas e consolidação · 16/11/2026

Gabriel quer que a própria Central explique o produto para a banca e leitores futuros, tanto em consulta rápida quanto em aprofundamento. Escolheu estrutura e narrativa agora, revisão factual quando os ajustes dos apps terminarem; home como síntese e Visão do produto como capítulo; quatro grupos de navegação com **submenus completos**. Esta escolha substitui a apresentação separada e não reduz os capítulos a páginas de índice. Feedback “Perfeito, ficou muito bom” refere-se às páginas do backlog já entregues; não constitui aprovação antecipada das novas telas.

Referência reutilizada e inspecionada: `docs/evidence/chama-home-navigation/dark-1440.png`. Contribui com cards 3D equivalentes, shell editorial, superfícies e tipografia. A nova home organiza problema, funcionamento, escolhas, construção e entrega. A abertura usa “Precisou? Chama.”, sem alterar o slogan da landing ou os arquivos da marca. Os capítulos principais recebem sínteses abertas antes do aprofundamento, e a Jornada absorve o roteiro de demonstração. Os dois temas e a redução de movimento existentes permanecem. Backlog e catálogo mantêm suas experiências aprovadas. [Decisão, revisão final pendente e evidências](../entrega-chama/central-consolidacao.md).


## Central · fichas técnicas · 16/11/2026

Gabriel escolheu manter a linguagem atual da Central nas páginas de arquitetura, tecnologias e IA. Reutilizados shell, temas, tipografia, abertura em camadas, tabelas e navegação; o mapa atual usa blocos de responsabilidades expansíveis. Referências inspecionadas: Fundamentos no celular para hierarquia editorial e legibilidade; Construção para a relação entre participação da IA, decisão humana e resultado; Central a150b37 para a organização vigente. Não foi escolhida outra direção visual. Origem, contribuições e verificações em [evidências das fichas](../evidence/chama-technical-sheets/README.md).

## Central · acabamento visual e navegação · 16/11/2026

Gabriel pediu a foto de Problema e oportunidade vertical com texto ao lado, o cinza do Admin, mais visibilidade para Padrões de uso e landing, ícones e navegação mais fluida. Sobre os cards da home: “Gosto das ilutrações mas o resto queria mudar”; rejeitou o raio inconsistente e o botão com sombra. O feedback vale para esta Central.

Referências efetivamente inspecionadas: Admin/Configurações para fundo grafite e hierarquia de superfícies; Central anterior para grade, ilustrações e shell. A revisão preserva os objetos 3D, usa cards com raio de 16px e ação integrada sem sombra, retrato sem recorte e navegação com ícones Phosphor. Padrões inicia aberto; a landing ganha painel próprio abaixo de Visão geral. Framer Motion coordena páginas, cards e expansão, respeitando a preferência de movimento reduzido inclusive quando muda com a sessão aberta. As quatro famílias e os submenus completos continuam. Não há nova aprovação estética do resultado nem medição de benefício. [Fontes, hashes e verificação](../evidence/chama-central-polish/README.md).

Correção posterior de Gabriel: ícones apenas para seções, sem ícones em cada página; a landing ficou aparente demais e deve ser um link no fundo da navbar. Esta escolha substitui o painel destacado descrito acima. O menu agora mantém ícones nos grupos/subseções e apresenta a landing como link textual discreto no rodapé. Feedback restrito à navegação desta Central. [Implementação e verificação](../evidence/chama-central-nav/README.md).

Nova revisão da organização: Gabriel pediu Processos em lugar de Processos de Design, Padrões de uso fora de Produto com um nome melhor que Fluxos e o conteúdo de Entrega dentro de Produto. A navegação usa **Produto, Experiência de uso, Design e Engenharia**. Experiência de uso reúne os seis capítulos operacionais; Produto incorpora Versão atual, critérios e backlog. Processos é o submenu de Design; categorias, breadcrumbs, links e leitura sequencial foram adaptados, preservando os endereços. A revisão é editorial e mantém a direção visual anterior. [Decisões e verificações](../evidence/chama-central-sections/README.md).

## Loja · demonstração na Central · 16/11/2026

O capítulo `/engineering/loja` segue a composição editorial existente de Entregador e Admin, cujas imagens foram inspecionadas: hierarquia e índice do Entregador; avaliação, código antes/depois e evidências do Admin. A abertura apresenta capturas reais do formulário, acompanhamento e confirmação, seguida do roteiro e da revisão técnica. Preservada a organização da Central em `f1cf324`. [Referências, escopo e verificação](../evidence/chama-loja-central/README.md). A solicitação é específica à Loja na Central; não estabelece preferência global.

## Central · demonstração de Entregador e Admin · 16/11/2026

Gabriel aprovou o padrão da Loja e pediu sua aplicação a Entregador e Admin. Acrescentou “Só cuidado com os textos. Uma pessoa vai ler isso”, rejeitando detalhes de auditoria na apresentação. Os três capítulos agora usam textos editoriais próprios, com problema, experiência, exemplos de código e resultados; os relatórios completos permanecem em downloads. Capturas reais, roteiro e hierarquia seguem a Loja inspecionada. A preferência é específica a estas páginas da Central. [Escopo, fontes e validação](../evidence/chama-engineering-showcases/README.md).

## Central · código e qualidade · 17/11/2026

Gabriel confirmou a avaliação de toda a Central e a aplicação das melhorias, documentadas na própria Central e no repositório. Confirmou também que todos os grupos e submenus devem iniciar fechados, inclusive em links diretos. A abertura passa a ser manual; a escolha persiste apenas durante a navegação SPA. A revisão reaproveita os componentes editoriais e a direção visual atual, com ícones apenas nas seções e landing discreta no rodapé. As camadas WebP já utilizadas nas ilustrações também fornecem a composição estática. Não há novas ilustrações ou escolha estética global. [Diagnóstico, exemplos e validação](../evidence/chama-central-review/README.md).

## Central · textos, navegação e responsividade · 17/11/2026

Gabriel pediu ícone de início, link da landing laranja com seta, revisão de textos/responsividade e troca de “portfolio” por “central”. Confirmou incluir `chama-central.vercel.app`, mantendo o endereço anterior funcionando. A exceção do ícone na home e a seta no link externo não se estendem às páginas do menu. A landing continua como link no rodapé.

A direção visual anterior foi preservada. A revisão inspecionou o resumo editorial e a paginação em 768px: resumos/cards passam a usar a largura disponível, e a paginação responde ao próprio contêiner. O menu móvel também respeita exatamente o limite de 760px do shell editorial. Textos de abertura, navegação, versão atual, backlog e fichas usam “Central”; nomes operacionais, referências históricas e endereços antigos permanecem compatíveis. [Escopo e verificação](../evidence/chama-central-text/README.md).

## Central · verde e creme · 17/11/2026

Gabriel pediu: “Use mais do verde e do creme de forma consciente. Deixe laranja apenas para links e botões”. Preferência específica à interface da Central, sem mudança da arte ou da paleta oficial. Verde organiza títulos, identificação e contexto; creme aquece as superfícies claras e fornece texto sobre painéis verdes no escuro. Laranja fica nas ações. A base cinza, composição, tipografia e ilustrações anteriores permanecem.

Foram inspecionadas as referências do próprio projeto: paleta/assinaturas em Identidade visual, landing e home anterior. Os papéis editoriais têm tokens por tema, sem substituir os tokens canônicos ou o tema compartilhado dos apps. O guia mantém suas amostras de paleta e os conceitos ilustram botões em suas cores de ação. [Referências, diagnóstico, capturas e validação](../evidence/chama-central-colors/README.md).

Correção posterior, restrita aos três cards dos apps na home: “Os cards dos apps da home deixe como estava”. Restauradas as superfícies neutras, bordas, textos e seta da revisão `66c737c`; o verde e o creme permanecem no restante da Central. [Restauração e verificação](../evidence/chama-central-cards/README.md).

Correção de comportamento: ao navegar para outra página, inclusive por um link no conteúdo, fechar os demais grupos e abrir o grupo/subseção do destino, com a página selecionada. Entrada inicial e recarga continuam com tudo fechado. A exploração manual da mesma página permanece, e o histórico acompanha a página acessada. Este pedido substitui a permanência irrestrita da expansão manual entre páginas, registrada na primeira revisão de código. [Reprodução e validação](../evidence/chama-central-navigation/README.md).

## Central · pesquisa global · 17/11/2026

Campo no cabeçalho e painel de busca por páginas/trechos, incluindo backlog; no celular, logo e ícones de pesquisa, tema e menu. O painel reutiliza superfícies cinza, títulos verdes, destaques creme e ações laranja, preservando os cards neutros da home. A [home móvel aprovada](../evidence/chama-central-cards/home-light-390.png) foi inspecionada para hierarquia, marca e espaçamento. O menu móvel abre sobre a página para continuar acessível após saltar a um trecho, preservando a posição de leitura. O foco passa do campo ao resultado e respeita movimento reduzido. Escopo, referências e validação em [pesquisa global](../evidence/chama-central-search/README.md); sem nova preferência global atribuída a Gabriel.

## Central · fundamentos em pranchas visuais · 17/11/2026

Gabriel escolheu pranchas visuais amplas, rolagem editorial e interação pontual para apresentar o design system a quem avalia o projeto. Cor, tipografia, composição, ícones e movimento ganham demonstrações visuais; especificações ficam em detalhes expansíveis. A seleção de componentes passa a mostrar apenas três momentos: solicitar na Loja, retornar no Entregador e acompanhar no Admin. Marca permanece com seus capítulos atuais. As cores e escalas respeitam cada aplicação; os temas da Central não são apresentados como temas disponíveis nos apps.

Referências inspecionadas: Wise Direction para apresentação visual dos fundamentos; Uber Base Typography para amostras amplas e aprofundamento separado; Atlassian Color para mostrar cor ligada à função. Capturas e contribuições estão na [entrega das pranchas](../evidence/chama-foundation-plates/README.md). A escolha define a direção desta tarefa, sem aprovação estética antecipada do resultado nem preferência global pelas referências.


### Revisão de foco · Design system separado de Marca · 17/11/2026

Gabriel rejeitou a primeira prévia porque as telas roubavam atenção e os fundamentos ficaram mínimos. Pediu foco no design system e retirada do sistema em uso. Escolheu **Design system** como grupo separado de **Marca**, com capítulos diretos na lateral e sem a barra horizontal interna. A revisão apresenta amostras próprias de cor, valores e papéis; alfabetos, pesos, escala e entrelinha; espaço, grid, raios, camadas, ícones e movimento. Retiradas as capturas de apps e a página de aplicações. Esta escolha substitui, nesta Central, a seleção anterior dos três momentos do contato. A [Revisão 2](../evidence/chama-foundation-plates/revision-2/README.md) contém referências, evidências e limites; a implementação ainda não representa aprovação estética do resultado.
