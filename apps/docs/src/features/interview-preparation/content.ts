export const PreparationSections = [
	{
		id: "estrategia",
		title: "O que vale preparar",
		markdown: `**26 de novembro de 2026, quinta-feira, das 10h às 11h, no horário do convite.** Conversa com Douglas, Nana e Pérola, conforme informado por Gabriel. Conferir o fuso no calendário antes da reunião.

O briefing pede uma apresentação para cliente, até 15 minutos de uso do protótipo pelos entrevistadores e discussão de regras, hipóteses e pendências. Esse é o melhor ponto de partida. O convite confirma uma hora de reunião, mas a sequência da última etapa ainda não foi confirmada.

A [vaga de Engenharia de Produto da WeFit](https://br.linkedin.com/jobs/view/engenheiro-a-de-produto-at-wefit-digital-service-design-4480470718) reúne produto, UX, tecnologia, uso de IA e comunicação com clientes. Para este treino, a prioridade é sustentar decisões com exemplos do Chama e conectar implementação ao valor esperado.

| Frente de preparação | Evidência para abrir | O que explicar |
| --- | --- | --- |
| Problema e recorte | [Visão do produto](/product/overview) | Quem precisa do retorno e qual tarefa o MVP permite concluir. |
| Experiência e regras | [Jornada](/product/journey) e [decisões](/product/decisions) | Como a conversa muda de estado e quem tem autoridade sobre cada ação. |
| Tecnologia | [Arquitetura](/engineering/architecture) | Como os três apps compartilham o registro e os limites da memória. |
| IA e julgamento | [Processo de construção](/engineering/process) | Uma proposta da IA, sua revisão e uma escolha feita por Gabriel. |
| Evolução e valor | [Versão atual](/product/delivery) e [backlog](/product/backlog) | O que foi construído, o que é hipótese e qual experimento viria depois. |

**Critério do ensaio** — para cada escolha, conseguir explicar problema, alternativa, decisão, consequência e próximo aprendizado em até 90 segundos. É uma meta de treino, sem atribuir essa rubrica à WeFit.`,
	},
	{
		id: "roteiro",
		title: "Roteiro para a conversa de uma hora",
		markdown: `**Distribuição proposta para ensaio.** No início, combinar com os entrevistadores como preferem usar a hora e adaptar a ordem às perguntas.

| Minutos | Foco | Resultado esperado |
| --- | --- | --- |
| 00–05 | Apresentação e alinhamento | Explicar sua atuação e combinar o percurso. |
| 05–15 | Caso Chama e demonstração guiada | Apresentar problema, recorte, fluxo e uma decisão relevante. |
| 15–30 | Uso pelos entrevistadores | Deixar a pessoa operar, observar e responder ao que surgir. |
| 30–50 | Defesa e aprofundamento | Abrir regras, arquitetura, IA e escolhas conforme as perguntas. |
| 50–60 | Perguntas e fechamento | Entender expectativas da função e combinar próximos passos. |

### Abertura para adaptar à sua voz

“Minha atuação combina frontend, UX e pensamento de produto. Gosto de transformar uma necessidade em um fluxo que possa ser usado e discutido. No Chama, parti da loja que precisa conversar com o entregador e estruturei o caminho entre pedir, retornar e acompanhar. Vou mostrar esse percurso, explicar uma decisão importante e deixar vocês explorarem. Depois podemos aprofundar regras, arquitetura e como usei IA na construção.”

Treinar por tópicos, sem decorar o parágrafo. Para explicar por que WeFit, conectar um exemplo real da sua trajetória ao trabalho que a vaga descreve e ao que deseja desenvolver na função.

### Se o tempo encurtar

Em cinco minutos, mostrar uma solicitação atravessando os três perfis, defender P01 e citar um limite com seu próximo passo. Deixar marca, catálogo de componentes e detalhes de infraestrutura como material de apoio, abrindo quando contribuírem para a pergunta.`,
	},
	{
		id: "demo",
		title: "Demonstração que conta uma história",
		markdown: `**Cenário fictício** — uma loja precisa esclarecer uma informação do pedido com o entregador. Use uma referência exclusiva de ensaio e dados fictícios. A demonstração pública compartilha os registros entre visitantes.

1. Na **Loja**, criar a solicitação com referência, mensagem objetiva e telefone de retorno. Explicar que esse número é do contato da loja. O telefone interno do entregador pertence à operação.
2. No **Entregador**, localizar a mesma referência e ler o contexto. Mostrar a ação de ligar, explicando que abrir o discador não comprova conversa. Durante a demo, simular a conversa sem realizar ligação real.
3. Deslizar para informar o retorno. Observar a solicitação passando para **Aguardando Loja** nos outros perfis. A mudança deve aparecer entre apps, sem depender de uma aba isolada.
4. Na **Loja**, mostrar a decisão de finalizar ou reabrir. Explicar que essa etapa é uma evolução posterior do MVP e que uma reabertura preserva o histórico.
5. No **Admin**, localizar a referência com filtros, conferir os estados e abrir o histórico. Usar o registro para mostrar como a operação investiga uma exceção.
6. Entregar o controle com uma tarefa concreta, como localizar o contato ou reabrir explicando a necessidade de outro retorno. Observar onde a pessoa hesita antes de explicar a interface.

**Cuidado na narrativa** — o cenário base do teste é solicitar, notificar de forma simulada, confirmar e acompanhar. A decisão da Loja, os prazos de 24 horas e o Web Push opcional pertencem à evolução. Mostrar essa cronologia evita apresentar todo o produto atual como o recorte inicial.

### Plano de apoio

Abrir previamente os três apps e a Central. Se o serviço falhar, reconhecer a falha, preservar a solicitação e usar [jornada](/product/journey), [versão atual](/product/delivery) e evidências para discutir o fluxo. Capturas ilustram o comportamento registrado, sem comprovar o funcionamento ao vivo naquele momento.`,
	},
	{
		id: "decisoes",
		title: "As quatro decisões para defender",
		markdown: `Abrir [regras canônicas](/rules) durante a conversa. As decisões abaixo foram adotadas no protótipo e seguem como hipóteses operacionais a validar.

| Decisão | Argumento para defender | Custo ou validação pendente |
| --- | --- | --- |
| P01 · O entregador declara a conversa pelo deslize e a Loja decide o próximo passo | Mantém o gesto direto e distingue relato de retorno da decisão da loja. O encerramento automático identifica falta de decisão. | Validar compreensão de “finalizar”, prazo de 24 horas e risco de contestação. Encerrar não comprova solução de toda a entrega. |
| P02 · Admin combina busca e filtros | Ajuda a localizar uma ocorrência quando a referência do pedido está incompleta. | Validar combinações mais frequentes e esforço de manutenção dos filtros. |
| P03 · Vazio, carregamento e falha têm estados próprios | A ausência de pendências pode ser entendida sem confundir com indisponibilidade. | Observar compreensão da mensagem e do próximo evento esperado. |
| P04 · Aviso simulado no app para o desafio | Permite testar a jornada sem contratar um canal externo. | A evolução com push exige permissões, alcance por dispositivo, confiabilidade e avaliação de custos. |

### O que levar para alinhamento com Produto

Quem mantém os vínculos entre loja e entregador? Quem deve receber o retorno? Como tratar ninguém atender? O que caracteriza sucesso operacional? Quais horários e SLAs fazem sentido? Qual canal atende aos dispositivos reais? A reunião deve sair com responsáveis por responder essas lacunas e um experimento prioritário, antes de ampliar o escopo.`,
	},
	{
		id: "historias",
		title: "Histórias reais para as perguntas comportamentais",
		markdown: `Preparar três histórias em tópicos. Usar situação, responsabilidade, ação pessoal e resultado observado. O [guia STAR do MIT](https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews/) recomenda exemplos específicos e prática sem memorizar respostas.

### 1. Simplificar uma proposta que cresceu demais

**Base no Chama** — o formulário de sete resultados do retorno foi rejeitado. A revisão recuperou o deslize direto e atribuiu à Loja a decisão posterior. Explicar qual problema você percebeu, por que preferiu esse caminho e a consequência para os estados. Resultado demonstrável é a mudança do fluxo. Compreensão e impacto ainda precisam de pesquisa. [Consultar B11](/product/backlog/registro-retorno-contestacao).

### 2. Receber crítica e revisar a interface

**Base no Chama** — o detalhe da Loja acumulou informações e ações. O refinamento reorganizou mensagem, participantes e histórico, mantendo a função de detalhe. Explicar o que ficou confuso, sua orientação de hierarquia e como verificou a revisão. Evitar atribuir melhora de usabilidade sem observar usuários.

### 3. Negociar uma decisão no trabalho

**Exemplo a preencher por Gabriel** — escolher uma situação profissional com outra pessoa ou equipe, objetivo compartilhado, divergência concreta e seu papel. Registrar alternativas, acordo e resultado que você consegue sustentar. O Chama sozinho não demonstra colaboração em uma equipe de cliente.

Depois de cada resposta, avaliar se o entrevistador entenderia o que você fez pessoalmente, por que decidiu assim e o que aprendeu. Quando não houver número medido, descrever o resultado verificável e seu limite.`,
	},
	{
		id: "perguntas-wefit",
		title: "Perguntas para fazer à WeFit",
		markdown: `Escolher três conforme o que já tiver sido respondido na conversa.

- Que resultado vocês esperam que a pessoa nesta função consiga produzir nos primeiros 90 dias?
- Em um projeto recente, como dividiram descoberta com cliente, prototipação e evolução para produção?
- Como a equipe decide que uma hipótese está pronta para ser implementada? Quem participa dessa decisão?
- Como o uso de IA é revisado quando envolve código, informação de cliente e decisões de produto?
- Qual é a maior dificuldade atual para conectar design, produto e engenharia nos projetos?
- Como são avaliados o sucesso de uma entrega e o desenvolvimento de quem ocupa esta função?

No fechamento, retomar um ponto concreto de conexão com a função e perguntar pelos próximos passos do processo.`,
	},
	{
		id: "fontes",
		title: "Fontes e grau de certeza",
		markdown: `Pesquisa e preparação atualizadas em **24/11/2026**.

- **Orientação do desafio** — [briefing original](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view), seção 4, orienta apresentação ao cliente, uso do protótipo e discussão de regras e pendências. A duração de até 15 minutos se refere ao uso pelos entrevistadores. O documento também traz 7 dias corridos e um recorte de construção de 2 horas, cuja distinção precisa ser explicada.
- **Perfil da função** — [anúncio de Engenharia de Produto da WeFit](https://br.linkedin.com/jobs/view/engenheiro-a-de-produto-at-wefit-digital-service-design-4480470718). Usado para escolher frentes de preparação. Não confirma as perguntas nem os critérios da reunião de Gabriel.
- **Técnica de treino** — [MIT · método STAR](https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews/). Base para estruturar exemplos reais e ensaiar respostas com flexibilidade.
- **Fontes do próprio projeto** — [regras](/rules), [decisões](/product/decisions), [processo](/engineering/process) e [entrega atual](/product/delivery). Comprovam decisões e implementação documentadas, sem comprovar impacto de negócio.
- **Convite informado por Gabriel** — data, duração e participantes vieram do convite compartilhado na conversa. Links de reunião e dados de acesso foram omitidos desta página pública. A agenda acima é uma proposta de preparação.

O material não presume os cargos dos participantes, uma entrevista de código ao vivo ou um formato final que a empresa ainda não descreveu.`,
	},
] as const;

export const DefenseQuestions = [
	{
		question: "Qual problema você priorizou e o que cortou?",
		answer:
			"Priorizei tornar rastreável o pedido de conversa entre Loja, Entregador e operação. O recorte original tem três perfis, registro compartilhado e aviso simulado. Autenticação, banco durável, mapas e canais externos ficaram fora. Explicar por que essa fatia permite discutir o fluxo de ponta a ponta e qual hipótese ainda falta validar.",
		path: "/product/traceability",
	},
	{
		question: "Isso foi feito em duas horas? E os sete dias?",
		answer:
			"O briefing menciona duas horas de construção e sete dias corridos de prazo. Apresentar a cronologia real entre primeira versão, entrega e evoluções posteriores. Consultar o histórico antes de responder. Não atribuir tudo que está publicado ao intervalo de duas horas nem inventar horas trabalhadas. Se houver dúvida sobre o recorte, explicitar como foi interpretado.",
		path: "/engineering/process",
	},
	{
		question: "O que foi decisão sua e o que veio da IA?",
		answer:
			"Escolher um exemplo concreto de entrada, proposta, revisão e resultado. No retorno, Gabriel rejeitou o formulário de sete resultados e orientou o deslize direto com decisão posterior da Loja. A IA apoiou exploração, implementação e verificações. Explicar o que você revisou e demonstrar domínio do código, inclusive seus limites. Não há inferência de LLM nos fluxos atuais do produto.",
		path: "/engineering/process",
	},
	{
		question: "Por que a Loja precisa decidir depois do entregador?",
		answer:
			"O entregador pode declarar que conversou sem garantir que a loja não precisa de outro retorno. A Loja pode finalizar ou reabrir com descrição. Após 24 horas sem decisão, o sistema encerra com identificação de que a Loja não confirmou. Esse prazo é hipótese operacional, e o automático não significa aceite ou solução do pedido.",
		path: "/product/backlog/registro-retorno-contestacao",
	},
	{
		question: "O que acontece com duas abas ou uma resposta incerta?",
		answer:
			"A operação pública usa API HTTP com atualizações SSE, versão de registro, sessão e recibos de operação. Consultar o estado após resposta incerta antes de reenviar. Explicar uma corrida concreta, como reabrir enquanto outra aba tenta finalizar, e como a escrita antiga é recusada. A memória continua sendo um limite mesmo com esse controle de concorrência.",
		path: "/engineering/architecture",
	},
	{
		question: "Por que monorepo e separação em pacotes?",
		answer:
			"Os três perfis compartilham regras, contratos e identidade. Separar domínio, transporte, dados e UI permite mudar apresentação sem duplicar regras. Abrir uma transição real e seguir seu caminho no código. Reconhecer o custo de navegação e configuração dessa estrutura, comparando com uma versão menor para um produto de uma única tela.",
		path: "/engineering/architecture",
	},
	{
		question: "Como você sabe que essa experiência funciona?",
		answer:
			"Há verificações de comportamento, integração e inspeção visual documentadas. Ainda falta pesquisa com usuários reais. Propor tarefas de pedir retorno, interpretar Aguardando Loja e decidir se reabre, observando conclusão, dúvidas e erros. Revisar a hipótese com os achados antes de afirmar melhora de usabilidade.",
		path: "/product/delivery",
	},
	{
		question: "Que métricas acompanharia e como decidiria sucesso?",
		answer:
			"Como hipótese, acompanhar mediana e p90 do tempo entre solicitação e retorno informado, proporção sem retorno, reaberturas e encerramentos automáticos. Definir denominador e período antes de comparar. Uma reabertura pode sinalizar retorno insuficiente ou correção legítima, então ouvir a loja e segmentar os casos. Não há baseline nem meta validada no protótipo.",
		path: "/product/backlog",
	},
	{
		question: "Por que implementar push se o desafio só pedia simulação?",
		answer:
			"O aviso simulado atende ao recorte original. PWA e Web Push vieram como exploração posterior para alcance fora do app. É preciso reconhecer esse aumento de escopo e discutir quando ele se justificaria. Avaliar alcance, permissões, falhas e custo do canal, sem prometer entrega física que os testes ainda não comprovam.",
		path: "/product/delivery",
	},
	{
		question: "Qual seria o primeiro passo para produção?",
		answer:
			"Alinhar contexto e risco com o cliente, depois definir identidade e autorização por perfil, persistência transacional e auditoria. Planejar observabilidade, proteção dos telefones, retenção e recuperação de falhas. Um piloto restrito deve medir o fluxo antes de uma expansão. A prioridade concreta depende da operação real, ainda não conhecida.",
		path: "/engineering/architecture",
	},
	{
		question: "O que faria diferente se começasse hoje?",
		answer:
			"Uma resposta possível é explicitar antes o significado de atendimento e separar o MVP das explorações de marca, infraestrutura e notificações. Escolher uma revisão real para mostrar como a ambiguidade afetou a solução. Explicar o que manteria, o que cortaria e qual teste faria cedo. Ajustar a resposta à sua avaliação, sem transformá-la em uma crítica ensaiada que você não sustenta.",
		path: "/product/decisions",
	},
	{
		question: "Como lidaria com uma objeção do cliente durante a demo?",
		answer:
			"Pedir um exemplo da rotina que motivou a objeção, retomar a necessidade e verificar a regra afetada. Explicar a decisão atual e suas consequências, propor uma alternativa ou um experimento e registrar quem confirma a mudança. Completar com uma história profissional real que mostre como você escuta e negocia.",
		path: "/product/journey",
	},
] as const;

export const PreparationTasks = [
	{
		id: "opening",
		day: "24/11",
		text: "Ensaiar abertura e conexão com a vaga em até 90 segundos.",
	},
	{
		id: "timeline",
		day: "24/11",
		text: "Conferir cronologia e separar MVP, entrega e evoluções posteriores.",
	},
	{
		id: "rules",
		day: "24/11",
		text: "Defender P01–P04 com alternativa, consequência e validação pendente.",
	},
	{
		id: "stories",
		day: "25/11",
		text: "Preparar três histórias reais, incluindo uma de colaboração profissional.",
	},
	{
		id: "demo",
		day: "25/11",
		text: "Ensaiar a demonstração guiada em dez minutos e praticar uma interrupção.",
	},
	{
		id: "mock",
		day: "25/11",
		text: "Fazer um simulado com perguntas difíceis e registrar três ajustes.",
	},
	{
		id: "questions",
		day: "25/11",
		text: "Escolher três perguntas para a WeFit e ensaiar o fechamento.",
	},
	{
		id: "setup",
		day: "26/11",
		text: "Revisar fuso, testar áudio e compartilhamento às 9h30, abrir materiais e entrar às 9h55 no horário do convite.",
	},
] as const;
