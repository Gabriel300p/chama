export const chapters = [
	{
		id: "recorte",
		label: "O recorte",
		title: "O primeiro desenho foi uma decisão de produto.",
		intro:
			"O desafio parecia pedir três telas. Antes delas, Gabriel precisou definir o que um pedido de retorno realmente significava.",
		body: "A referência do pedido seria livre, o destino viria do vínculo da loja e o atendimento dependeria de uma declaração do entregador. Essas escolhas deram forma a uma jornada curta: pedir, retornar, confirmar e acompanhar. O Chama organiza o contato; o resultado da conversa continua pertencendo às pessoas.",
		decision:
			"Gabriel rejeitou uma direção inicial baseada no Linear e trouxe o foco para as tarefas da loja e do entregador.",
		result:
			"Três perspectivas do mesmo contato, com responsabilidades explícitas e critérios de aceite antes da expansão das telas.",
		source: "/product/decisions",
		sourceLabel: "Entender as decisões de produto",
		evidence: "Diário IA01–IA02 e regras do desafio, 12–15/11/2026.",
	},
	{
		id: "exploracao",
		label: "As tentativas",
		title: "Uma interface se encontra nas revisões.",
		intro:
			"As primeiras telas ajudaram a tornar as dúvidas visíveis: o que precisava aparecer primeiro, como a fila deveria se mover e onde cada ação deveria ficar.",
		body: "No Entregador, Gabriel explorou temas claros e escuros, diferentes hierarquias de card, carrossel e painel inferior. Algumas revisões seguiram adiante; outras foram retomadas. Ao voltar a uma composição escolhida, a gaveta de notificações permaneceu. O percurso preservou decisões úteis de cada tentativa, em vez de tratar a última versão como uma resposta automática.",
		decision:
			"O contato em foco precisava reunir loja, referência, mensagem e ações. Trocar de card, ligar e confirmar deveriam ter efeitos distintos.",
		result:
			"Um card com contexto, uma fila navegável e uma confirmação explícita de conversa. Histórico e notificações ganharam lugares próprios.",
		source: "/design/evolution/entregador",
		sourceLabel: "Explorar as versões do Entregador",
		evidence:
			"Capturas históricas, sete marcos de evolução e registros das revisões de 15–17/11/2026.",
	},
	{
		id: "identidade",
		label: "A identidade",
		title: "A marca também precisava conversar.",
		intro:
			"“Laranja e grafite. Urbano, rua e alto astral.” A direção registrada por Gabriel aproximava o Chama do bairro em que a conversa acontece.",
		body: "A escolha da direção C foi seguida por ajustes de peso, arredondamento e abertura da chama. A assinatura recebeu vetores próprios; Bricolage Grotesque e Manrope passaram a organizar títulos e leitura. O trabalho se estendeu às aplicações, às cores semânticas e aos componentes, até a identidade funcionar em um formulário, no celular e na apresentação do case.",
		decision:
			"Gabriel selecionou a assinatura e pediu refinamentos concretos no desenho. Os estudos orientaram a escolha, sem se tornarem todos versões de uso.",
		result:
			"Uma identidade distribuível, com vetores, fontes, licenças, tokens e exemplos de aplicação. O guia distingue a marca das cores de erro, atenção e sucesso.",
		source: "/brand/evolucao",
		sourceLabel: "Ver a evolução da identidade",
		evidence: "Escolha C, vetores antes/depois e kit de marca 2.1.3.",
	},
	{
		id: "experiencia",
		label: "As três perspectivas",
		title: "O mesmo contato atravessa três experiências.",
		intro:
			"Na Loja, a prioridade é explicar o pedido e conferir quem vai atender. No Entregador, ler o contexto e agir. Na Operação, acompanhar o conjunto.",
		body: "A revisão antes do envio, a máscara do telefone, os filtros, o histórico e o CSV foram refinados em seus contextos de uso. O discador permanece uma ação separada da confirmação. Os estados de espera, falha e ausência de contatos fazem parte da experiência, assim como o caminho de recuperação quando a rede interrompe uma resposta.",
		decision:
			"Os apps compartilham dados e componentes, enquanto cada perspectiva mantém sua própria tarefa e composição.",
		result:
			"Uma solicitação criada na Loja aparece no Entregador e no Admin. A confirmação altera o mesmo registro e preserva o histórico da conversa.",
		source: "/product/journey",
		sourceLabel: "Percorrer a jornada completa",
		evidence:
			"Fluxos, estados, capturas dos três apps e verificações HTTP/SSE.",
	},
	{
		id: "colaboracao",
		label: "A colaboração",
		title: "A IA propôs. Gabriel deu direção ao trabalho.",
		intro:
			"A colaboração atravessou a leitura do desafio, as alternativas visuais, o código, os textos e as verificações. Os registros mostram também correções e propostas recusadas.",
		body: "Houve reconstrução de materiais após problemas de composição no Figma, exploração editável no Paper, geração de cenas e mockups e implementação iterativa no código. Gabriel definiu prioridades, escolheu referências e avaliou resultados. A revisão textual independente examinou um pacote intermediário; não executou o produto nem substituiu a revisão humana da experiência.",
		decision:
			"As propostas precisavam ser confrontadas com o problema, com os registros das escolhas e com a interface funcionando.",
		result:
			"Código, materiais visuais e documentação com origem identificada. A ficha de IA explica a participação das ferramentas e os limites do que foi registrado.",
		source: "/engineering/process",
		sourceLabel: "Consultar a ficha de inteligência artificial",
		evidence:
			"Diário seletivo de IA, síntese da entrega e revisão textual independente. O histórico disponível não é uma transcrição integral.",
	},
	{
		id: "construcao",
		label: "A construção",
		title: "O acabamento também está por trás da tela.",
		intro:
			"Com as experiências funcionando, a revisão passou a alcançar as dependências, os arquivos e a forma de sustentar a mesma regra em lugares diferentes.",
		body: "O monorepo separa apps, apresentação, dados, domínio, transporte e assets. A refatoração organizou entradas e features, nomeou componentes e trouxe layouts e estados para o Tailwind no JSX. A consolidação precisou conciliar entregas que estavam em branches diferentes. Contratos, testes e comparação no navegador ajudaram a conferir se a reorganização preservava o que já havia sido escolhido.",
		decision:
			"Reutilizar o que tem responsabilidade compartilhada e manter as regras de negócio fora dos componentes de apresentação.",
		result:
			"Uma base integrada e reproduzível, com fronteiras verificadas e documentação vinculada à entrega. As escolhas de arquitetura podem ser examinadas além das capturas.",
		source: "/engineering/architecture",
		sourceLabel: "Conhecer a arquitetura consolidada",
		evidence:
			"Refinamento de arquitetura de 17/11/2026, testes de contratos e comparação visual.",
	},
	{
		id: "aprendizados",
		label: "O que permanece",
		title: "Um resultado que pode ser explorado e questionado.",
		intro:
			"A entrega reúne o produto demonstrável e o caminho que levou até ele. As telas mostram o resultado; as decisões ajudam a entender por que ele assumiu essa forma.",
		body: "O Chama usa participantes fictícios e um serviço em memória. Checks técnicos e inspeções de interface sustentam os cenários executados, mas ainda não demonstram benefício operacional ou validação com usuários reais. O backlog preserva hipóteses como apoio ampliado e recursos com IA, com seu estado de proposta identificado. O próximo aprendizado exige observar pessoas usando o produto em um contexto real.",
		decision:
			"Separar o que foi construído, o que foi verificado e o que ainda precisa ser aprendido.",
		result:
			"Uma demonstração com limites claros e evidências consultáveis, sem atribuir impacto a métricas que não foram medidas.",
		source: "/product/delivery",
		sourceLabel: "Ver a entrega e suas evidências",
		evidence: "Critérios de aceite, avaliação final e backlog do produto.",
	},
] as const;
export type ProcessChapterContent = (typeof chapters)[number];
