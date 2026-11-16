import { BACKLOG_PATH, BacklogRoutes } from "./content/backlog-routes";

const ExistingPages = [
	{ group: "Início", label: "Visão geral do Chama", path: "/" },
	{ group: "Produto", label: "Visão do produto", path: "/product/overview" },
	{ group: "Produto", label: "Jornada do contato", path: "/product/journey" },
	{
		group: "Produto",
		label: "Critérios e rastreabilidade",
		path: "/product/traceability",
	},
	{ group: "Produto", label: "Decisões", path: "/product/decisions" },
	{ group: "Produto", label: "Entrega atual", path: "/product/delivery" },
	{ group: "Produto", label: "Backlog e evoluções", path: "/product/backlog" },
	{ group: "Produto", label: "Regras canônicas", path: "/rules" },
	{
		group: "Engenharia",
		label: "Ficha de inteligência artificial",
		path: "/engineering/process",
	},
	{
		group: "Engenharia",
		label: "Arquitetura e responsabilidades",
		path: "/engineering/architecture",
	},
	{
		group: "Engenharia",
		label: "Ficha de tecnologias",
		path: "/engineering/technologies",
	},
	{
		group: "Engenharia",
		label: "Entregador: código e qualidade",
		path: "/engineering/entregador",
	},
	{
		group: "Design",
		section: "Processo de design",
		label: "Evolução do Entregador",
		path: "/design/evolution/entregador",
	},
	{
		group: "Engenharia",
		label: "Admin: código e qualidade",
		path: "/engineering/admin",
	},
	{ group: "Marca", label: "Visão geral", path: "/brand" },
	...[
		["identidade", "Identidade visual"],
		["expressao", "Expressão"],
		["aplicacoes", "Aplicações"],
		["arquivos", "Arquivos"],
		["evolucao", "Evolução"],
	].map(([path, label]) => ({ group: "Marca", label, path: `/brand/${path}` })),
	{ group: "Fundamentos", label: "Visão e tokens", path: "/foundations" },
	...[
		["colors", "Cores e temas"],
		["typography", "Tipografia de interface"],
		["layout", "Espaço e superfícies"],
		["interaction", "Interação e acessibilidade"],
	].map(([path, label]) => ({
		group: "Fundamentos",
		label,
		path: `/foundations/${path}`,
	})),
	{ group: "Componentes", label: "Catálogo completo", path: "/components" },
	{ group: "Componentes", label: "Button", path: "/components/button" },
	{ group: "Componentes", label: "Input", path: "/components/input" },
	{ group: "Componentes", label: "Status", path: "/components/status" },
	{ group: "Componentes", label: "Feedback", path: "/components/feedback" },
	...[
		["brand", "Brand"],
		["select", "Select"],
		["textarea", "Textarea"],
		["field", "Field"],
		["modal", "Modal"],
		["pagination", "Pagination"],
		["metric-card", "MetricCard"],
		["contact-detail", "ContactDetail"],
		["app-home-header", "AppHomeHeader"],
		["dashboard-shell", "DashboardShell"],
		["state-transition", "StateTransition"],
		["data-table", "DataTable"],
		["data-pagination", "DataPagination"],
		["text-filter", "TextFilter"],
		["select-filter", "SelectFilter"],
		["filter-toolbar", "FilterToolbar"],
		["column-visibility", "ColumnVisibility"],
		["export-csv", "ExportCsv"],
		["toast", "Toast"],
		["service-notice", "ServiceNotice"],
	].map(([path, label]) => ({
		group: "Componentes",
		label,
		path: `/components/${path}`,
	})),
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
export interface NavigationItem {
	group: string;
	label: string;
	path: string;
	section?: string;
}
const Groups = ["Produto", "Design", "Engenharia", "Entrega"];
const delivery = [
	"/product/delivery",
	"/product/traceability",
	"/product/backlog",
];
const pages: NavigationItem[] = ExistingPages.map((item) => {
	if (delivery.includes(item.path)) return { ...item, group: "Entrega" };
	if (["Marca", "Fundamentos", "Componentes"].includes(item.group))
		return { ...item, group: "Design", section: item.group };
	if (item.group === "Padrões")
		return { ...item, group: "Produto", section: "Padrões de uso" };
	return item;
});
const Navigation = [
	...pages.filter((item) => item.path === "/"),
	...Groups.flatMap((group) =>
		group === "Entrega"
			? delivery
					.map((path) => pages.find((item) => item.path === path))
					.filter((item): item is NavigationItem => !!item)
			: pages.filter((item) => item.group === group),
	),
];
const ReadingOrder = Navigation.filter((item) => item.path !== "/rules");
const SOURCE =
	"https://github.com/WeLearn-Academy/Gabriel300p-engenheiro-de-produto/blob/feat/chama-v1/";
const PageNavigation: NavigationItem[] = [
	...BacklogRoutes.map((item) => ({
		group: "Entrega",
		label: item.label,
		path: `${BACKLOG_PATH}/${item.slug}`,
	})),
	...Navigation,
	{
		group: "Design",
		section: "Marca",
		label: "Movimento da marca",
		path: "/brand/movimento",
	},
];
export { Navigation, PageNavigation, Groups, ReadingOrder, SOURCE };
