const Navigation = [
	{ group: "Início", label: "Product Case", path: "/" },
	{ group: "Produto", label: "Visão do produto", path: "/product/overview" },
	{ group: "Produto", label: "Jornada do contato", path: "/product/journey" },
	{
		group: "Produto",
		label: "Critérios e rastreabilidade",
		path: "/product/traceability",
	},
	{ group: "Produto", label: "Decisões", path: "/product/decisions" },
	{ group: "Produto", label: "Entrega atual", path: "/product/delivery" },
	{ group: "Produto", label: "Regras canônicas", path: "/rules" },
	{
		group: "Engenharia",
		label: "Arquitetura e responsabilidades",
		path: "/engineering/architecture",
	},
	{ group: "Marca", label: "Identidade e aplicações", path: "/brand" },
	{ group: "Fundamentos", label: "Fundamentos em uso", path: "/foundations" },
	{ group: "Componentes", label: "Button", path: "/components/button" },
	{ group: "Componentes", label: "Input", path: "/components/input" },
	{ group: "Componentes", label: "Status", path: "/components/status" },
	{ group: "Componentes", label: "Feedback", path: "/components/feedback" },
	{
		group: "Padrões",
		label: "Solicitar contato",
		path: "/patterns/contact-request",
	},
	{
		group: "Padrões",
		label: "Retornar e confirmar",
		path: "/patterns/return-and-confirm",
	},
	{
		group: "Padrões",
		label: "Acompanhar na operação",
		path: "/patterns/admin-follow-up",
	},
	{
		group: "Padrões",
		label: "Apoio e ciência",
		path: "/patterns/operational-support",
	},
	{
		group: "Padrões",
		label: "Disponibilidade da loja",
		path: "/patterns/store-availability",
	},
	{ group: "Padrões", label: "Estados e transições", path: "/patterns/states" },
];
const Groups = [
	...new Set(
		Navigation.filter((item) => item.path !== "/").map((item) => item.group),
	),
];
const ReadingOrder = Navigation.filter((item) => item.path !== "/rules");
const SOURCE =
	"https://github.com/WeLearn-Academy/Gabriel300p-engenheiro-de-produto/blob/feat/chama-v1/";
export { Navigation, Groups, ReadingOrder, SOURCE };
