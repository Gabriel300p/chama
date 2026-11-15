import type { FlowDefinition } from "./types";

const Journey: FlowDefinition = {
	id: "V00",
	title: "Um contato, três perspectivas",
	purpose:
		"Da solicitação à conversa confirmada, com contexto para quem precisa agir.",
	revision: "Marcos 01/02 · v0.4/v0.5",
	sourceId: "419e735a39f681d1b9dcc15d59ca90c1",
	sourceLabel: "Jornadas e blueprint",
	status: "Proposta de serviço · conteúdo para revisão",
	implementation:
		"O ciclo compartilhado é o alvo do produto. Hoje os três apps Nx usam instâncias independentes do mock; um envio na Loja ainda não chega aos outros perfis.",
	entry: "Loja com entregador predefinido no cenário fictício.",
	result:
		"Conversa confirmada pelo Entregador e situação disponível aos três públicos.",
	steps: [
		{
			id: "request",
			actor: "Loja",
			title: "Pedir retorno",
			summary: "Referência, mensagem e telefone da loja.",
			detail:
				"A loja descreve a ocorrência e confere por qual número o entregador deve retornar. A referência identifica o contexto, sem consulta a uma base de pedidos.",
			rationale:
				"Um pedido curto reúne o contexto que antes se dispersava no contato pessoal.",
			rules: ["RN01", "RN02", "RN07"],
			exceptions: [
				{
					title: "Validação ou pausa",
					description:
						"Preservar o rascunho e explicar o que impede o envio. Pausa por loja é especificada, mas não está implementada nos apps Nx.",
				},
			],
			x: 24,
			y: 44,
		},
		{
			id: "register",
			actor: "Sistema",
			title: "Registrar e avisar",
			summary: "Registro confirmado e aviso interno simulado.",
			detail:
				"O sucesso depende de criar o registro no mock compartilhado. O aviso fica dentro do produto, sem push, SMS ou WhatsApp externos.",
			rationale:
				"Compartilhar o mesmo registro permite acompanhar a solicitação com consistência.",
			rules: ["RN03", "RN04", "P04"],
			exceptions: [
				{
					title: "Falha no envio",
					description:
						"Não mostrar sucesso antes da resposta. Manter os dados para tentar novamente sem duplicar a mesma operação.",
				},
			],
			x: 234,
			y: 44,
		},
		{
			id: "return",
			actor: "Entregador",
			title: "Ler e retornar",
			summary: "Consultar contexto e ligar para a loja.",
			detail:
				"O contato mais antigo orienta o destaque inicial. Uma escolha manual continua selecionada quando chega outro aviso. A conversa acontece fora do aplicativo.",
			rationale:
				"Preservar a leitura respeita uma tarefa já iniciada e reduz perda de contexto.",
			rules: ["RN07", "P01"],
			exceptions: [
				{
					title: "Abrir discador",
					description:
						"Não comprova ligação realizada nem atendimento. Voltar deve preservar o contato e reconciliar a consulta.",
				},
			],
			x: 444,
			y: 44,
		},
		{
			id: "confirm",
			actor: "Entregador",
			title: "Confirmar conversa",
			summary: "Ação explícita após o retorno.",
			detail:
				"Somente o Entregador declara que conversou. Ler, ligar, esperar ou receber ciência da operação não conclui a pendência.",
			rationale:
				"A confirmação humana evita usar um sinal técnico como prova de uma conversa.",
			rules: ["P01", "D04", "D25"],
			exceptions: [
				{
					title: "Cancelar ou falhar",
					description:
						"Manter pendente. Apoio e ciência são opcionais e não bloqueiam essa confirmação.",
				},
			],
			x: 444,
			y: 244,
		},
		{
			id: "follow",
			actor: "Loja / Sistema",
			title: "Acompanhar resultado",
			summary: "Pendente ou atendida, com fato registrado.",
			detail:
				"A confirmação atualiza o estado e acrescenta o evento com ator e horário. Atendimento significa conversa realizada, não resolução da entrega.",
			rationale:
				"Distinguir conversa de solução evita prometer o que o produto não observa.",
			rules: ["RN03", "RN05", "P01"],
			exceptions: [
				{
					title: "Sem sincronização atual",
					description:
						"Essa atualização entre os três apps ainda precisa ser implementada. O portal explica a proposta, sem executar a solicitação.",
				},
			],
			x: 234,
			y: 244,
		},
		{
			id: "admin",
			actor: "Admin",
			title: "Consultar e acompanhar",
			summary: "Visibilidade paralela desde a criação.",
			detail:
				"A operação consulta registros, responsáveis, filtros e eventos. Seu acompanhamento é paralelo ao retorno, sem ser condição para o Entregador confirmar.",
			rationale:
				"Centralizar o acompanhamento reduz a dependência de mensagens pessoais dispersas.",
			rules: ["RN05", "RN06", "RN09"],
			exceptions: [
				{
					title: "Apoio opcional",
					description:
						"O Entregador pode pedir apoio uma vez. A ciência do Admin não comprova ajuda externa nem encerra o contato. Apoio/pausa ainda não estão nos apps Nx.",
				},
			],
			x: 24,
			y: 244,
		},
	],
	edges: [
		{ from: "request", to: "register" },
		{ from: "register", to: "return" },
		{ from: "return", to: "confirm" },
		{ from: "confirm", to: "follow" },
		{ from: "register", to: "admin", label: "Em paralelo" },
	],
	components: [
		{ label: "Solicitar contato", path: "/patterns/contact-request" },
		{ label: "Retornar e confirmar", path: "/patterns/return-and-confirm" },
		{ label: "Acompanhar na operação", path: "/patterns/admin-follow-up" },
	],
};
const RequestFlow: FlowDefinition = {
	id: "F01",
	title: "Solicitar contato",
	purpose:
		"Transformar uma ocorrência em pedido de retorno com contexto e destino definido.",
	revision: "Marco 01 · v0.4",
	sourceId: "419e735a39f68190af10eef06cf8aa5f",
	sourceLabel: "F01 — Solicitar contato",
	status: "Padrão de diagrama aprovado · conteúdo de produto para revisão",
	implementation:
		"A Loja Nx valida e cria contatos no mock local, com tratamento de duplicidade e erro. A sincronização entre apps, pausa e contato habitual persistido continuam pendentes.",
	entry: "Loja selecionada e entregador vinculado ao cenário.",
	result: "Solicitação confirmada ou rascunho preservado para continuidade.",
	steps: [
		{
			id: "context",
			actor: "Loja",
			title: "Conferir o contexto",
			summary: "Loja, destino predefinido e disponibilidade.",
			detail:
				"O destinatário vem do contexto fictício da loja. Não há lista de entregadores nem associação derivada do código do pedido.",
			rationale:
				"Evitar uma escolha intermediária preserva o envio direto previsto no briefing.",
			rules: ["RN01", "RN02", "L01"],
			exceptions: [
				{
					title: "Loja pausada",
					description:
						"Na especificação, bloquear novo envio, explicar indisponibilidade e manter rascunho e contatos anteriores. A pausa não existe nesta revisão Nx.",
				},
			],
			x: 24,
			y: 44,
		},
		{
			id: "fill",
			actor: "Loja",
			title: "Descrever a ocorrência",
			summary: "Referência livre, mensagem e retorno.",
			detail:
				"Referência de 1–40 caracteres; mensagem de 5–500; nome opcional até 60. Telefone da loja com DDD, 10–11 dígitos, aceitando formatação usual. Remover espaços externos do texto.",
			rationale:
				"Validar preenchimento melhora a utilidade do contato sem consultar a existência do pedido.",
			rules: ["RN01", "RN07", "L03"],
			exceptions: [
				{
					title: "Campos inválidos",
					description:
						"Validar na saída do campo e ao enviar. Mensagens próximas aos campos; foco no primeiro inválido após tentativa. “0” é referência válida.",
				},
			],
			x: 234,
			y: 44,
		},
		{
			id: "review",
			actor: "Loja / Sistema",
			title: "Revisar repetição",
			summary: "Decidir entre consultar ou reenviar.",
			detail:
				"Comparar a referência literal entre pendentes da mesma loja, retirando apenas espaços externos. “001” difere de “1”; “ABC” difere de “abc”.",
			rationale:
				"Referências repetidas podem representar contato já aberto ou uma necessidade consciente de novo envio.",
			rules: ["RN01", "D05–D08"],
			exceptions: [
				{
					title: "Consultar existente",
					description: "Não cria solicitação e preserva rascunho.",
				},
				{
					title: "Enviar novamente",
					description:
						"Reenvio intencional cria outro registro. Não confundir com repetir a mesma tentativa após falha.",
				},
			],
			x: 444,
			y: 44,
		},
		{
			id: "submit",
			actor: "Sistema",
			title: "Criar no mock",
			summary: "Progresso sem múltiplos envios.",
			detail:
				"Impedir clique repetido durante o processamento. Confirmar sucesso somente depois da criação. O serviço local atual identifica a operação para reconhecer uma repetição da mesma tentativa.",
			rationale:
				"Um clique não é evidência de registro; a confirmação depende do serviço.",
			rules: ["RN03", "RN04", "L06"],
			exceptions: [
				{
					title: "Falha ou resposta incerta",
					description:
						"Manter dados e permitir recuperação sem duplicar a mesma tentativa. Revalidar disponibilidade na especificação de pausa.",
				},
			],
			x: 444,
			y: 244,
		},
		{
			id: "success",
			actor: "Loja",
			title: "Receber confirmação",
			summary: "Identificação e acompanhamento do contato.",
			detail:
				"O contato criado aparece no acompanhamento local da Loja. O aviso interno simulado previsto usa o mesmo registro, sem envio externo.",
			rationale:
				"Um resultado compreensível mostra o que aconteceu e como continuar.",
			rules: ["RN03", "RN04", "P04"],
			exceptions: [
				{
					title: "Limite atual",
					description:
						"Os apps Nx ainda não compartilham a instância do mock. A confirmação local não comprova entrega ao Entregador atual.",
				},
			],
			x: 234,
			y: 244,
		},
		{
			id: "continue",
			actor: "Loja",
			title: "Continuar o atendimento",
			summary: "Aguardar retorno sem perder contexto.",
			detail:
				"A evolução prevê oferecer salvar contato habitual quando cabível. Essa preferência pertence à loja neste navegador, separada da solicitação.",
			rationale:
				"Reutilizar um telefone habitual pode reduzir preenchimento futuro sem alterar o pedido já criado.",
			rules: ["D05–D08", "F06"],
			exceptions: [
				{
					title: "Agora não ou falha ao salvar",
					description:
						"Não desfaz a solicitação confirmada. Essa preferência persistida ainda não está implementada no app Nx.",
				},
			],
			x: 24,
			y: 244,
		},
	],
	edges: [
		{ from: "context", to: "fill" },
		{ from: "fill", to: "review" },
		{ from: "review", to: "submit" },
		{ from: "submit", to: "success" },
		{ from: "success", to: "continue" },
	],
	components: [
		{ label: "Button real", path: "/components/button" },
		{ label: "Fundamentos", path: "/foundations" },
	],
};
const ReturnFlow: FlowDefinition = {
	id: "F02",
	title: "Retornar e confirmar conversa",
	purpose:
		"Ler o contexto, retornar à loja e declarar a conversa sem concluir o contato automaticamente.",
	revision: "Marco 02 · v0.5",
	sourceId: "419e735a39f68116815cd718be998f9b",
	sourceLabel: "F02 — Ler, retornar e confirmar",
	status: "Conteúdo para revisão",
	implementation:
		"O Entregador Nx tem destaque, lista inferior, discador e confirmação explícita no mock local. Apoio, reconciliação entre apps e instalação PWA não estão concluídos.",
	entry: "Entregador selecionado e consulta da loja vinculada.",
	result:
		"Conversa confirmada ou pendência preservada com o contexto de leitura.",
	steps: [
		{
			id: "recognize",
			actor: "Entregador",
			title: "Reconhecer a pendência",
			summary: "Contato mais antigo em destaque.",
			detail:
				"O destaque inicial orienta a maior espera. É possível ler e ligar diretamente; expandir a lista não é obrigatório.",
			rationale: "A informação principal chega antes de uma navegação extra.",
			rules: ["P03", "D05–D08"],
			exceptions: [
				{
					title: "Sem pendentes",
					description:
						"Explicar a ausência e manter acesso aos atendidos. Diferenciar erro de consulta e lista vazia.",
				},
			],
			x: 24,
			y: 44,
		},
		{
			id: "choose",
			actor: "Entregador",
			title: "Ler ou escolher contato",
			summary: "Lista por botão ou gesto, seleção preservada.",
			detail:
				"Loja, referência, mensagem, espera e telefone de retorno compõem o contexto. Uma seleção manual prevalece enquanto a pessoa lê.",
			rationale:
				"Novos avisos não devem interromper a leitura de um contato já escolhido.",
			rules: ["RN07", "RN09"],
			exceptions: [
				{
					title: "Novo contato",
					description: "Atualizar lista e aviso discreto sem trocar a seleção.",
				},
			],
			x: 234,
			y: 44,
		},
		{
			id: "call",
			actor: "Entregador",
			title: "Abrir o discador",
			summary: "Conversa acontece fora do aplicativo.",
			detail:
				"O número é o telefone de retorno da loja. Voltar ao app preserva seleção e posição; a especificação prevê reconciliar o estado antes de novas ações.",
			rationale:
				"O app observa uma intenção de retorno, não o resultado de uma ligação externa.",
			rules: ["RN07", "P01", "D04"],
			exceptions: [
				{
					title: "Não conseguiu conversar",
					description:
						"Manter pendente. Não registrar “ligação realizada” como fato inferido. Apoio opcional não é condição de confirmação.",
				},
			],
			x: 444,
			y: 44,
		},
		{
			id: "declare",
			actor: "Entregador",
			title: "Declarar a conversa",
			summary: "Revisar “Já conversei” antes de confirmar.",
			detail:
				"A confirmação se refere ao contato atual. O Admin não atende em nome do Entregador e nenhuma ciência é exigida para essa ação.",
			rationale:
				"Uma declaração explícita evita encerrar por leitura, tempo ou tentativa de ligação.",
			rules: ["P01", "D25"],
			exceptions: [
				{
					title: "Cancelar",
					description: "Fechar a confirmação mantém o contato pendente.",
				},
				{
					title: "Pedir apoio",
					description:
						"A evolução prevê um pedido por contato e ciência opcional do Admin. É um ciclo paralelo, ainda ausente no Nx.",
				},
			],
			x: 444,
			y: 244,
		},
		{
			id: "confirm",
			actor: "Sistema",
			title: "Confirmar no serviço",
			summary: "Bloquear repetição e aguardar resultado.",
			detail:
				"A mutação registra o atendimento e o evento com ator e horário após a resposta do mock. A propagação entre apps depende da integração ainda pendente.",
			rationale:
				"O estado exibido deve refletir um fato confirmado pelo serviço.",
			rules: ["RN03", "RN05", "P01"],
			exceptions: [
				{
					title: "Falha",
					description:
						"Preservar pendência e oferecer nova tentativa sem gerar atendimento ou evento extra.",
				},
			],
			x: 234,
			y: 244,
		},
		{
			id: "result",
			actor: "Entregador",
			title: "Revisar o resultado",
			summary: "Atendida, com acesso ao histórico.",
			detail:
				"Mostrar o resultado do contato atual antes de oferecer a próxima pendência. A conversa confirmada não implica que a entrega foi resolvida.",
			rationale:
				"Dar continuidade sem remover abruptamente a confirmação que a pessoa acabou de realizar.",
			rules: ["P01", "D04"],
			exceptions: [
				{
					title: "Lista concluída",
					description:
						"Manter acesso aos atendidos. Testes de retorno do discador e continuidade em aparelho físico permanecem necessários.",
				},
			],
			x: 24,
			y: 244,
		},
	],
	edges: [
		{ from: "recognize", to: "choose" },
		{ from: "choose", to: "call" },
		{ from: "call", to: "declare" },
		{ from: "declare", to: "confirm" },
		{ from: "confirm", to: "result" },
	],
	components: [
		{ label: "Button real", path: "/components/button" },
		{ label: "Jornada integrada", path: "/product/journey" },
	],
};
const AdminFlow: FlowDefinition = {
	id: "F04",
	title: "Acompanhar na operação",
	purpose:
		"Localizar uma solicitação, entender sua sequência e voltar à consulta com o contexto preservado.",
	revision: "Marco 02 · v0.5",
	sourceId: "419e735a39f6819e968cf15f535fda5a",
	sourceLabel: "F04 — Localizar, inspecionar e voltar",
	status: "Conteúdo para revisão",
	implementation:
		"O Admin Nx oferece indicadores derivados, filtros combinados na URL, detalhe e atividade sobre fixtures locais. Ciência e pausa por loja ainda não foram implementadas.",
	entry: "Admin selecionado; referência vazia e filtros em Todos.",
	result:
		"Contato e fatos registrados consultados, ou situação de consulta explicada.",
	steps: [
		{
			id: "situate",
			actor: "Admin",
			title: "Entender o cenário",
			summary: "Indicadores com recorte identificado.",
			detail:
				"Distinguir indicadores gerais, período e resultados filtrados. Os números atuais são calculados sobre fixtures, sem métricas de operação real.",
			rationale:
				"Um número só é interpretável quando sua origem e recorte são claros.",
			rules: ["RN05", "D09–D10"],
			exceptions: [
				{
					title: "Consulta falhou",
					description:
						"Informar erro e recuperação. Não apresentar falha como ausência de registros.",
				},
			],
			x: 24,
			y: 44,
		},
		{
			id: "filter",
			actor: "Admin",
			title: "Localizar contato",
			summary: "Referência, status, loja e entregador.",
			detail:
				"Busca e filtros separados combinam seus resultados. A referência segue livre e não consulta cadastro externo. A lista informa quantos resultados correspondem à consulta.",
			rationale:
				"Separar critérios permite encontrar o contato sem assumir o perfil de outra pessoa.",
			rules: ["RN01", "RN06", "D26"],
			exceptions: [
				{
					title: "Combinação sem vínculo",
					description:
						"Mostrar resultado vazio sem mudar filtros silenciosamente. Limpar filtros restaura o início.",
				},
			],
			x: 234,
			y: 44,
		},
		{
			id: "inspect",
			actor: "Admin",
			title: "Inspecionar o detalhe",
			summary: "Contexto, responsáveis e telefones por papel.",
			detail:
				"Identificar telefone de retorno da loja e telefone interno do Entregador. Consultar ator, horário e eventos registrados.",
			rationale:
				"Distinguir informação operacional de informação de retorno protege o significado de cada campo.",
			rules: ["RN05", "RN07", "RN09"],
			exceptions: [
				{
					title: "Fatos não observados",
					description:
						"Não inferir leitura, ligação realizada, ajuda prestada, satisfação ou solução da entrega.",
				},
			],
			x: 444,
			y: 44,
		},
		{
			id: "parallel",
			actor: "Admin",
			title: "Reconhecer apoio, se houver",
			summary: "Ciência opcional, sem atender pelo Entregador.",
			detail:
				"Na evolução, registrar ciência uma vez em pedido de apoio ainda pendente. Pausa/retomada atua em uma loja e exige sua própria confirmação.",
			rationale:
				"Acompanhamento e disponibilidade são responsabilidades distintas da confirmação de conversa.",
			rules: ["D25", "D29", "F03", "F05"],
			exceptions: [
				{
					title: "Recursos ainda ausentes",
					description:
						"Ciência e pausa são especificados, mas não estão disponíveis nos apps Nx. Cancelar ou falhar preserva a consulta e não cria evento antecipado.",
				},
			],
			x: 444,
			y: 244,
		},
		{
			id: "history",
			actor: "Admin",
			title: "Consultar a sequência",
			summary: "Linha do tempo e situação do contato.",
			detail:
				"Apoio e ciência permanecem no histórico quando a conversa é confirmada. Somente o Entregador altera atendimento pela confirmação explícita.",
			rationale:
				"O histórico precisa explicar o que aconteceu sem atribuir à operação ações que não realizou.",
			rules: ["RN05", "P01", "D25"],
			exceptions: [
				{
					title: "Compartilhamento pendente",
					description:
						"A evolução Nx ainda não lê a mesma instância de dados da Loja e do Entregador.",
				},
			],
			x: 234,
			y: 244,
		},
		{
			id: "back",
			actor: "Admin",
			title: "Retomar a consulta",
			summary: "Busca, filtros, foco e posição preservados.",
			detail:
				"Fechar detalhe permite continuar a lista anterior. A navegação não deve apagar a intenção de consulta nem modificar filtros de forma silenciosa.",
			rationale:
				"Preservar contexto reduz a necessidade de reconstruir a mesma busca após cada inspeção.",
			rules: ["RN06", "D26"],
			exceptions: [
				{
					title: "Falha ou retorno de ação",
					description:
						"Manter o contexto e oferecer recuperação. A execução física e a revisão humana continuam partes distintas da validação documental.",
				},
			],
			x: 24,
			y: 244,
		},
	],
	edges: [
		{ from: "situate", to: "filter" },
		{ from: "filter", to: "inspect" },
		{ from: "inspect", to: "history", label: "Consulta principal" },
		{ from: "inspect", to: "parallel", label: "Opcional" },
		{ from: "parallel", to: "history" },
		{ from: "history", to: "back" },
	],
	components: [
		{ label: "Button real", path: "/components/button" },
		{ label: "Regras canônicas", path: "/rules" },
	],
};
const Flows = {
	journey: Journey,
	request: RequestFlow,
	return: ReturnFlow,
	admin: AdminFlow,
};
export { Flows };
