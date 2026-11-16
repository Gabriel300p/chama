# Central do Produto — apresentação WeFit

## Decisão e recorte

Gabriel escolheu refinar toda a Central e criar uma trilha para apresentar e compartilhar o case. O roteiro equilibra produto, processo com IA e demonstração em 10–15 minutos. A direção é editorial, derivada da marca aprovada, nos temas claro e escuro. A validação fica no Tailscale; acesso externo à banca permanece para outra etapa.

A base inspecionada foi `7e81dd2`, que já inclui o serviço compartilhado e suas evidências HTTPS. O trabalho foi isolado em `feat/chama-central-wefit`. As atualizações paralelas até `4c66cf4` foram incorporadas, preservando a evolução da Loja, o ajuste das cores semânticas e ampliando o catálogo para 24 entradas. Apps, API, contratos de domínio, assets canônicos e ZIP da marca não são alterados por esta revisão. ColumnVisibility recebe apenas a opção `modal?: boolean`, padrão true; a Central usa false para consulta não modal, mantendo o comportamento dos consumidores existentes.

## Experiência entregue

- Home com capturas reais dos três apps, entrada para apresentação, caminhos por assunto e acesso às demonstrações.
- `/apresentacao` abre a primeira etapa. URLs próprias: `/apresentacao/problema`, `/apresentacao/decisoes`, `/apresentacao/solucao`, `/apresentacao/marca`, `/apresentacao/construcao` e `/apresentacao/evidencias`.
- Seis etapas com contexto, anterior/próximo, identificação da etapa ativa, foco no título e histórico normal do navegador. O roteiro sugere 12 minutos; não é uma duração comprovada por ensaio com Gabriel.
- Capturas ampliáveis em nova aba, links para apps e roteiro de demonstração recolhível. Não há iframe dos apps ou mudança no estado operacional para preparar a apresentação.
- `/engineering/process` documenta três exemplos de colaboração e revisão, com arquivos históricos identificados por período. Os registros disponíveis não constituem uma transcrição completa dos prompts.
- Layout comum revisado em todos os capítulos, com títulos, leitura, tabelas, demonstrações e imagens. Índice após a abertura em telas menores e páginas largas, recolhível e acessível por teclado.
- Catálogo dos 24 componentes e composições organizado por tarefa. Diagramas recebem entradas resumidas; geometrias, nós, conexões e originais são preservados. Arquitetura consulta a documentação atual em vez de apresentar o mock independente anterior como estado vigente.
- Entrega atual reúne relatórios da integração por HTTPS e distingue implementação, verificações técnicas e avaliação futura com usuários.

## Referências e contribuição observada

Reutilizadas as referências já escolhidas nesta frente, sem nova pesquisa de estilo: guia escuro da marca (`docs/brand/case/previews/dark-guide.png`) para grafite, laranja pontual, papéis semânticos e Bricolage/Manrope; capturas existentes da Central para preservar a consulta por capítulos; capturas reais de Loja, Entregador e Admin em `docs/evidence/chama-shared-service` para apresentar a implementação efetiva. A foto da lojista e o mockup de celular já pertencem ao conjunto de imagens de IA aprovado.

O feedback explícito desta rodada foi “1 e 2. Pensando na apresentação da WeFit”, seguido das escolhas de trilha, equilíbrio produto/IA, direção editorial, capturas com links e revisão de toda a Central. Seu escopo é o Chama e esta apresentação; não define preferência global. Não houve nova geração paga, nova referência externa ou publicação no corpus de inspirações.

## Interfaces e operação

As URLs anteriores continuam válidas. As novas rotas são somente da Central; a única adição de API pública é `ColumnVisibility.modal?: boolean`, com padrão preservado. Tema, chave de preferência e downloads canônicos são preservados. Relatórios pequenos usam arquivos emitidos pelo build, evitando navegação bloqueada para URLs `data:`.

Os links privados de demonstração usam Loja `17443`, Entregador `21443` e Admin `20443`, conferidos no readback da integração. No desenvolvimento local, resolvem localhost nas portas 4320, 4321 e 4322. O acesso externo continua exigindo Tailscale.

Preview de QA isolado em loopback 4628. Publicação autorizada no destino existente `https://pure-pandora.tail323ebb.ts.net:14443/`, preservando as outras rotas do Tailscale e os assets antigos para páginas abertas. A landing em 18443 conserva sua publicação própria.

## Verificação

Comandos pertinentes: `NX_DAEMON=false npx nx run-many -t typecheck,lint --projects=docs`, `NX_DAEMON=false npx nx run docs:build`, `npm run check:boundaries`, `npm run test:docs:brand`, `npm run test:docs:presentation` e os recortes de regressão de diagramas/navegação/downloads em `test:docs:portal`.

Os runners do projeto mantêm `chromiumSandbox: true`. Nesta máquina, o launcher já existente executa Chrome como usuário sem privilégios; o CLI gerenciado havia falhado por tentar iniciar Chrome como root. Nenhum sandbox ou controle global foi desativado.

Resultados, capturas e comprovação do destino: [evidências desta revisão](../evidence/chama-central-wefit/README.md).

A checagem de animação do F01 passou a coletar frames dentro do navegador com requestAnimationFrame. A inspeção confirmou a transição nos dois sentidos; uma medição isolada após 150 ms podia observar o estado final por latência da automação. A correção muda a medição, preservando a animação e os diagramas.


## Direção posterior: Central como experiência única

A escolha de uma apresentação separada foi substituída por Gabriel em 16/11/2026. A Central passa a oferecer síntese e aprofundamento nas próprias páginas; os endereços `/apresentacao` redirecionam aos capítulos correspondentes. Este documento preserva o contexto histórico. A decisão vigente e a revisão final pendente estão em [Consolidação da Central](central-consolidacao.md).
