# Chama · direção aprovada para a revisão

## Entregador, Loja e Admin · retorno visual e detalhe · 25/11/2026

Ajuste posterior na Loja: “Seu chama, de perto.” passa a “Precisou? Chama.”. Quando o contato é finalizado, a atividade abre automaticamente com o histórico, mantendo o recolhimento manual disponível.

Gabriel pediu mais destaque para atraso no Entregador, o mesmo feedback verde do deslize do Entregador na finalização da Loja e a modal do Admin com a composição já feita na Loja, adaptada à operação. A pendência que alcança o tempo de atenção configurado recebe selo “Atrasado”, ícone, fundo suave e contorno discreto no cartão; a fila também identifica o atraso, sem pulsação contínua. A Loja mostra progresso verde durante o gesto e mantém o sucesso com check brevemente antes de liberar a reabertura, respeitando movimento reduzido.

A modal do Admin segue o cabeçalho compacto com pedido/status, mensagem e histórico à esquerda e participantes em painel à direita. Mantém links para Loja/Entregador, telefone interno, prazo, tempo até retorno e sinais de reabertura/vínculo. No celular, usa uma coluna com rolagem interna e fechamento acessível. As datas ficam nos eventos, sem repetir um painel de datas acima do histórico. Referências inspecionadas: modal atual da Loja, modal anterior do Admin e gesto/sucesso do Entregador em execução. O feedback aplica-se a estes elementos do Chama. [Capturas, fontes e verificação](../evidence/chama-contact-details-feedback/README.md).

## Central · primeira versão e evolução da Loja/Admin · 24/11/2026

Gabriel pediu adicionar a primeira versão à apresentação e documentar a evolução visual de Admin e Loja. A direção editorial existente foi preservada. Referências inspecionadas: seção de produto do case contínuo, para hierarquia e ampliação de capturas; imagens originais de 12/11 e registros posteriores dos dois apps, para compor o percurso com evidência. A página inicial da versão histórica mostra acesso pelo Tailscale, roteiro e materiais de origem. As evoluções oferecem comparação entre dois registros e cinco marcos por app, com capturas completas ampliáveis e explicação de contexto, mudança e leitura. O feedback é específico à apresentação do Chama, sem nova preferência global ou aprovação de usabilidade atribuída ao usuário. [Fontes e validação](../evidence/app-evolution/README.md).

## Central · case contínuo e completo · 24/11/2026

Gabriel pediu: “Deixe mais completo. Não precisa se prender ao molde de powerpoint”. A apresentação passa a ser um case contínuo, com nove seções acessíveis por rolagem e índice fixo. A composição mantém a identidade Chama e amplia problema, organização do briefing, construção, experiência, decisões, marca, IA, arquitetura e próximos aprendizados. Referências inspecionadas: abertura publicada da versão anterior, para continuidade de marca, e apresentação da linguagem visual do próprio Chama, para relação entre identidade, exemplos e explicação. As interfaces podem ser ampliadas em diálogos. O pedido orienta esta apresentação do Chama, sem estabelecer preferência global para outros projetos. [Fontes e verificação](../evidence/chama-case-completo/README.md).

## Central · abertura visual da apresentação · 24/11/2026

Pedido de Gabriel: “Quero deixar uma página central da apresentação que eu consiga mostrar e que seja mais visual”. A rota `/apresentacao` passa a abrir uma apresentação em quatro etapas, na direção editorial existente do Chama. Referências inspecionadas: apresentação anterior do próprio projeto, para títulos grandes e capturas dos apps; portfólio Ericsin no corpus local, para a separação entre abertura curta e vitrine de trabalhos. A nova composição usa as ilustrações aprovadas, capa real do PDF, árvore dos arquivos iniciais, capturas históricas identificadas e decisões ligadas às evidências. Os capítulos têm links próprios e controles anterior/próximo. Não foi atribuída aprovação de mercado ou preferência global a Gabriel. [Referências e verificação](../evidence/chama-apresentacao-visual/README.md).

## Central · apresentação do processo · 24/11/2026

Gabriel aprovou a página de preparação e pediu uma seção Apresentação na sidebar, com outra tela para mostrar sua contribuição a partir dos commits e conversas do Codex. A nova página preserva a direção editorial da Central. Referência inspecionada: `docs/evidence/wefit-preparacao/desktop.png`, para largura de leitura, índice lateral, tipografia e hierarquia. PDF e Markdown iniciais aparecem primeiro; a narrativa usa seis marcos, com trechos e commits recolhidos por etapa. Os arquivos históricos são lidos e baixados na própria página. Esse direcionamento se aplica à apresentação do processo do Chama. [Fontes e verificação](../evidence/chama-apresentacao/README.md).

## Admin · estados vazios e rolagem · 18/11/2026

Gabriel pediu substituir os estados vazios do dashboard. A prancheta repetida dá lugar a cinco ícones Phosphor duotone contextualizados (volume, situação, loja, pendências e atividade), com superfície teal, traço creme e detalhes laranja. Referências inspecionadas: dashboard público atual e captura `docs/evidence/admin-v1/dashboard-desktop.png`, para manter hierarquia e linguagem dos painéis. Mantém-se a direção existente; o feedback é específico deste dashboard. [Implementação e conferência](../evidence/admin-scroll-empty-20261118/README.md).

## Admin · tabelas e filtros · 17/11/2026

Revisão solicitada por Gabriel: retirar os indicadores grandes de Lojas e Entregadores; tornar os badges das tabelas mais leves; recuperar a organização anterior dos filtros de Contatos. A referência visual inspecionada foi a variante [soft do Radix Badge](https://www.radix-ui.com/themes/docs/components/badge): preenchimento discreto, escala compacta e texto legível. A adaptação mantém a paleta Chama, badges de 24 px e um estado atual por contato; reabertura, encerramento anterior e vínculo ficam no detalhe. Filtros recuperados da revisão `6c8c1e6`, com os estados atuais do produto. A orientação seguinte de Gabriel remove Reabertura como filtro independente e acrescenta Reaberta em Status, para contatos reabertos que ainda aguardam retorno. Depois de um novo retorno ou encerramento, prevalece a situação atual. Consultas avançadas recebidas por link continuam identificadas por chips removíveis.

Correções adicionais solicitadas: ícone de Encerradas sem fundo preenchido; todas as horas no eixo de Hoje, incluindo 05h e 08h. Em larguras estreitas, somente a área do gráfico rola horizontalmente, sem comprimir os rótulos.

## Admin · teal · 17/11/2026

Cor corrigida explicitamente por Gabriel em 17/11/2026: **`#164D49`**, substituindo `#134E4A` nas definições atuais da paleta. O Admin usa esse token nos fundos de status, detalhes de apoio e gráfico. O creme `#FEF3C7` permanece nos rótulos. O gráfico não tem contorno decorativo; o anel de 208 px e o intervalo de 8 px entre percentual e legenda central dão espaço ao conteúdo. As referências anteriores abaixo registram a paleta usada à época.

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


## Central · processo criativo e fechamento · 17/11/2026

Gabriel escolheu um capítulo visual próprio na Central, com entrada no menu e na home, voz editorial em terceira pessoa e foco em sua trajetória de decisões. A direção editorial aprovada, os dois temas, Bricolage/Manrope e os papéis das cores foram preservados. A abertura e a metodologia da WeFit foram inspecionadas para orientar a progressão entre desafio, escolhas, execução e resultado, sem adotar outra identidade visual.

O capítulo usa capturas históricas e vetores do projeto, comparação de versões, decisões expansíveis e links para os aprofundamentos. A colaboração com IA é descrita com decisão e revisão humanas. O registro e suas fontes estão em [processo-criativo.md](processo-criativo.md). Essa direção vale para o Chama e não estabelece uma preferência visual global.

## Revisão de foco · Design system separado de Marca · 17/11/2026

Gabriel rejeitou a primeira prévia porque as telas roubavam atenção e os fundamentos ficaram mínimos. Pediu foco no design system e retirada do sistema em uso. Escolheu **Design system** como grupo separado de **Marca**, com capítulos diretos na lateral e sem a barra horizontal interna. A revisão apresenta amostras próprias de cor, valores e papéis; alfabetos, pesos, escala e entrelinha; espaço, grid, raios, camadas, ícones e movimento. Retiradas as capturas de apps e a página de aplicações. Esta escolha substitui, nesta Central, a seleção anterior dos três momentos do contato. A [Revisão 2](../evidence/chama-foundation-plates/revision-2/README.md) contém referências, evidências e limites; a implementação ainda não representa aprovação estética do resultado.

### Visão do sistema como home · 17/11/2026

Gabriel pediu uma home própria para a Visão do sistema e apontou a repetição do capítulo de cores. A abertura agora apresenta a linguagem do Chama e orienta a exploração dos cinco fundamentos por entradas visuais. Paletas, valores, tokens e amostras detalhadas permanecem nos capítulos. A referência Wise Direction contribui com a organização dos acessos; a linguagem editorial da Central permanece. [Feedback e verificação](../evidence/chama-foundation-plates/home/README.md).

### Equilíbrio cromático da Central · 17/11/2026

Gabriel mantém a direção atual (“Eu gosto como está, mas precisamos equilibrar mais”) e escolheu suavizar também a abertura do design system, com ajuste em toda a Central. Grandes fundos de apresentação passam a ser neutros; títulos e pequenos acentos verdes permanecem. Creme e verde suave distinguem duas miniaturas, com ação principal laranja na abertura. Os resumos de capítulos e os cards de escolhas seguem a base neutra. Paleta, assinaturas, ilustrações e demonstrações mantêm seus valores. [Decisões e validação](../evidence/chama-foundation-plates/color-balance/README.md).

### Retirada dos resumos repetidos · 17/11/2026

Gabriel identificou que os cards introdutórios “O essencial” repetiam a informação dos capítulos e autorizou a retirada completa, após confirmar sua existência antes da mudança de cores. As aberturas mantêm título e descrição e seguem para o conteúdo; saem os dois formatos de resumo, inclusive em Marca. Essa decisão substitui o pedido de restaurar a aparência dos cards do topo. [Conferência e entrega](../evidence/chama-foundation-plates/remove-summaries/README.md).


## B11 revisado · decisão da Loja · 17/11/2026

Gabriel rejeitou a experiência de sete resultados e determinou restaurar o Entregador. O deslize volta a salvar diretamente. A Loja decide dentro do acompanhamento ou detalhe do pedido, com descrição e confirmação de ação, mantendo superfícies, tipografia e cores atuais. Não há nova direção visual. Referências inspecionadas: `docs/evidence/code-quality-refinement/courier-after.png` (histórico compacto) e `loja-after.png` (cartões e hierarquia da Loja). A ficha B11 reutiliza o explorador de diagramas da Central. [Regra vigente](../product/briefing-finalizacao-contato.md) e [evidências da revisão](../evidence/chama-confirmacao-loja/README.md).

### Ações e abertura direta da Central · 17/11/2026

Gabriel pediu retirar o atalho do processo criativo da home, concentrar os acessos aos apps em setas laranja nos resumos da Entrega, começar Marca por Visão geral e abrir a Visão do sistema diretamente em “Explore o sistema”. Essa escolha substitui a abertura editorial anterior do Design system. No painel “Uma família, diferentes papéis.”, rejeitou o creme; a revisão usa o verde da identidade com conteúdo branco, preservando a grade. O feedback vale para esse painel, sem alterar o papel do creme no restante do projeto. [Referências e validação](../evidence/chama-central-actions/README.md).

## Loja e Entregador · refinamento de 17/11/2026

Feedback de Gabriel nesta revisão: status junto ao número do pedido, dispensa no cabeçalho, dispensa/reabertura em modais e finalização pelo mesmo deslize do Entregador. “Nova solicitação” reutiliza o botão de revisão com ícone. Horário à direita nas solicitações abertas; mensagem com rótulo legível. Recentes do Entregador ficam restritos a imagem, loja, pedido, ícone e horário; eventos apenas no Histórico do contato. A direção visual anterior permanece. Referências inspecionadas: capturas Loja aguardando e Entregador móvel da revisão B11, para localizar a redundância, e os componentes atuais RequestAction, Modal e SwipeToConfirm para manter consistência. [Escopo e validação](../evidence/chama-flow-polish/README.md).

Ajuste solicitado em 18/11: “Reabrir solicitação” tem ícone e label visível ao lado do deslize. Após finalizar, a ação fica à direita do número do pedido, no cabeçalho. “Não preciso mais do retorno” usa o mesmo botão secundário. No celular, o texto pode ocupar duas linhas, mantendo a ação ao lado do deslize.

### Loja · finalização e atividade do contato · 24/11/2026

O acompanhamento abre com a atividade recolhida. Ao expandir, o cartão da loja e do entregador usa a composição centralizada da confirmação do pedido e aparece antes dos eventos, cujos horários ficam à direita quando há espaço. A descrição opcional orienta o registro do que ficou combinado e mostra o limite de 500 caracteres. Na reabertura, o campo obrigatório pergunta o que ainda precisa ser resolvido. **Reabrir solicitação** usa o mesmo botão à direita do cabeçalho antes e depois da finalização. O deslize tem rótulo centralizado e ocupa toda a largura da área de decisão.

As capturas anteriores da Loja em [desktop](../evidence/chama-flow-polish/loja-awaiting-desktop.png) e [390 px](../evidence/chama-flow-polish/action-labels/awaiting-390.png) orientaram o ajuste. A captura desktop mostrou o espaço disponível à direita dos eventos. A captura móvel mostrou a diferença entre o raio do deslize e o do botão secundário, além do espaço ocupado pelos textos acima da descrição.

O modal da Loja funciona como ficha de consulta. O cabeçalho reúne pedido e situação. A mensagem tem destaque à esquerda e os participantes ficam à direita no desktop. O histórico permanece aberto logo abaixo da mensagem e do prazo, na coluna esquerda, com eventos, autor, horário e comentários. A coluna de participantes acompanha os dois blocos à direita. O prazo aparece uma única vez enquanto aguarda a Loja. No celular, os blocos formam uma coluna com rolagem própria. As ações de finalizar e reabrir ficam no acompanhamento. A captura anterior em duas colunas orienta a composição desta revisão.
