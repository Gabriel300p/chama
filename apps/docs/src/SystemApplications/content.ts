import admin from "../../../../docs/evidence/chama-engineering-showcases/admin-dashboard.png";
import courier from "../../../../docs/evidence/chama-engineering-showcases/courier-conversation.png";
import store from "../../../../docs/evidence/loja-phone-toast/form-desktop.png";

export const SystemApplications = [
	{
		id: "solicitar",
		number: "01",
		app: "Loja",
		title: "Pedir com contexto.",
		description:
			"A referência identifica a entrega. A mensagem explica o que combinar. O contato fica perto da ação, para conferir antes de enviar.",
		src: store,
		alt: "Formulário atual da Loja: referência, mensagem e contato agrupados, campo de telefone com foco visível e botão Revisar solicitação em laranja escuro com texto creme.",
		width: 1440,
		height: 1010,
		href: "/engineering/loja",
		observations: [
			["Hierarquia", "Assunto primeiro. Contato e revisão completam o pedido."],
			[
				"Superfícies",
				"O campo se destaca do card; o card se destaca da página.",
			],
			[
				"Ação",
				"Laranja escuro com texto creme na ação principal atual da Loja.",
			],
		],
	},
	{
		id: "retornar",
		number: "02",
		app: "Entregador",
		title: "Ler. Retornar. Confirmar.",
		description:
			"Uma conversa por vez, com loja, pedido, mensagem e espera no mesmo lugar. Ligar e confirmar continuam sendo ações distintas.",
		src: courier,
		alt: "Entregador no celular: conversa do pedido 1042 com Z Deli, mensagem de Marina, tempo de espera, ação de ligar e controle Deslize para confirmar.",
		width: 390,
		height: 844,
		href: "/engineering/entregador",
		observations: [
			[
				"Tipografia",
				"O pedido e a mensagem têm destaque; a espera acompanha o contexto.",
			],
			["Ícones", "Telefone e seta ajudam a reconhecer ações diferentes."],
			["Interação", "A confirmação é explícita e acontece depois da conversa."],
		],
	},
	{
		id: "acompanhar",
		number: "03",
		app: "Admin",
		title: "Enxergar a operação.",
		description:
			"Números, gráficos e pendências se organizam em níveis. A visão geral separa o movimento do período do que precisa de atenção agora.",
		src: admin,
		alt: "Dashboard do Admin com três indicadores, pendências atuais, curva laranja de solicitações e gráfico de confirmações em verde, sobre superfícies grafite.",
		width: 1440,
		height: 1000,
		href: "/engineering/admin",
		observations: [
			["Composição", "Indicadores primeiro, evolução e situação lado a lado."],
			[
				"Cor",
				"Laranja no volume. Verde nas confirmações. Texto acompanha o significado.",
			],
			[
				"Leitura",
				"A faixa Agora mantém as pendências separadas do recorte histórico.",
			],
		],
	},
] as const;
