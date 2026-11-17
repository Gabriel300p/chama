import type { PageViewId } from "./page-views";
export const ComponentGroups = [
	{ id: "actions", title: "Ações e preenchimento" },
	{ id: "feedback", title: "Retornos e camadas" },
	{ id: "information", title: "Informação e navegação" },
	{ id: "identity", title: "Identidade e estrutura" },
] as const;
export interface ComponentDefinition {
	id: string;
	path: string;
	name: string;
	description: string;
	groupId: (typeof ComponentGroups)[number]["id"];
	view: PageViewId;
}
const definitions = [
	{
		id: "button",
		path: "/components/button",
		name: "Button",
		description: "Ações, variantes e estados.",
		groupId: "actions",
		view: "ButtonPage",
	},
	{
		id: "input",
		path: "/components/input",
		name: "Input",
		description: "Entrada e validação na composição.",
		groupId: "actions",
		view: "InputPage",
	},
	{
		id: "status",
		path: "/components/status",
		name: "Status",
		description: "Situação do contato em texto e ícone.",
		groupId: "feedback",
		view: "StatusPage",
	},
	{
		id: "feedback",
		path: "/components/feedback",
		name: "Feedback",
		description: "Vazio, carregamento, erro e nova tentativa.",
		groupId: "feedback",
		view: "FeedbackPage",
	},
	{
		id: "brand",
		path: "/components/brand",
		name: "Brand",
		description:
			"A assinatura aprovada em vetor, com compatibilidade para os usos anteriores.",
		groupId: "identity",
		view: "LibraryPage",
	},
	{
		id: "select",
		path: "/components/select",
		name: "Select",
		description: "Seleção nativa com a receita preenchida da biblioteca.",
		groupId: "actions",
		view: "LibraryPage",
	},
	{
		id: "textarea",
		path: "/components/textarea",
		name: "Textarea",
		description: "Entrada nativa de texto com múltiplas linhas.",
		groupId: "actions",
		view: "LibraryPage",
	},
	{
		id: "field",
		path: "/components/field",
		name: "Field",
		description:
			"Rótulo, controle e mensagem de ajuda ou erro em uma composição.",
		groupId: "actions",
		view: "LibraryPage",
	},
	{
		id: "modal",
		path: "/components/modal",
		name: "Modal",
		description:
			"Diálogo controlado com título, descrição, fechamento e retorno de foco.",
		groupId: "feedback",
		view: "LibraryPage",
	},
	{
		id: "pagination",
		path: "/components/pagination",
		name: "Pagination",
		description: "Navegação controlada entre páginas de contatos.",
		groupId: "information",
		view: "LibraryPage",
	},
	{
		id: "metric-card",
		path: "/components/metric-card",
		name: "MetricCard",
		description: "Uma medida com rótulo, contexto e tendência opcional.",
		groupId: "information",
		view: "LibraryPage",
	},
	{
		id: "contact-detail",
		path: "/components/contact-detail",
		name: "ContactDetail",
		description:
			"Detalhe de contato em diálogo, com mensagem, situação, participantes e atividade.",
		groupId: "information",
		view: "LibraryPage",
	},
	{
		id: "app-home-header",
		path: "/components/app-home-header",
		name: "AppHomeHeader",
		description: "Saudação com nome de exibição e área opcional de ações.",
		groupId: "identity",
		view: "LibraryPage",
	},
	{
		id: "dashboard-shell",
		path: "/components/dashboard-shell",
		name: "DashboardShell",
		description:
			"Estrutura de tela com navegação, barra superior e conteúdo rolável.",
		groupId: "identity",
		view: "LibraryPage",
	},
	{
		id: "state-transition",
		path: "/components/state-transition",
		name: "StateTransition",
		description: "Transição de conteúdo quando sua identidade muda.",
		groupId: "feedback",
		view: "LibraryPage",
	},
	{
		id: "data-table",
		path: "/components/data-table",
		name: "DataTable",
		description:
			"Tabela controlada com ordenação, colunas e apresentação móvel.",
		groupId: "information",
		view: "LibraryPage",
	},
	{
		id: "data-pagination",
		path: "/components/data-pagination",
		name: "DataPagination",
		description:
			"Adaptador da paginação B-Boss, com total, páginas numeradas e tamanho controlado.",
		groupId: "information",
		view: "LibraryPage",
	},
	{
		id: "text-filter",
		path: "/components/text-filter",
		name: "TextFilter",
		description:
			"Busca textual da B-Boss com nome acessível e ação de limpeza.",
		groupId: "information",
		view: "LibraryPage",
	},
	{
		id: "select-filter",
		path: "/components/select-filter",
		name: "SelectFilter",
		description:
			"Adaptador do Funnel da B-Boss: opções pesquisáveis em popover.",
		groupId: "information",
		view: "LibraryPage",
	},
	{
		id: "filter-toolbar",
		path: "/components/filter-toolbar",
		name: "FilterToolbar",
		description:
			"Composição de filtros com chips removíveis e limpeza conjunta.",
		groupId: "information",
		view: "LibraryPage",
	},
	{
		id: "column-visibility",
		path: "/components/column-visibility",
		name: "ColumnVisibility",
		description: "Menu de colunas opcionais com restauração de padrões.",
		groupId: "information",
		view: "LibraryPage",
	},
	{
		id: "export-csv",
		path: "/components/export-csv",
		name: "ExportCsv",
		description:
			"Ação de exportação acompanhada de utilitários para gerar CSV.",
		groupId: "information",
		view: "LibraryPage",
	},
	{
		id: "toast",
		path: "/components/toast",
		name: "Toast",
		description: "Avisos transitórios com tipos semânticos, ação e fechamento.",
		groupId: "feedback",
		view: "LibraryPage",
	},
	{
		id: "service-notice",
		path: "/components/service-notice",
		name: "ServiceNotice",
		description: "Aviso discreto de conexão, reconexão ou cenário isolado.",
		groupId: "feedback",
		view: "LibraryPage",
	},
] as const satisfies readonly ComponentDefinition[];
export type LibraryComponentId = Extract<
	(typeof definitions)[number],
	{ view: "LibraryPage" }
>["id"];
export const ComponentEntries: readonly ComponentDefinition[] = definitions;
export const ComponentsByPath: ReadonlyMap<string, ComponentDefinition> =
	new Map(ComponentEntries.map((entry) => [entry.path, entry]));
