import type { PageViewId } from "./page-views";
export const PageGroups = [
	{ id: "presentation", label: "Apresentação" },
	{ id: "product", label: "Produto" },
	{ id: "experience", label: "Experiência de uso" },
	{ id: "brand", label: "Marca" },
	{ id: "design", label: "Design system" },
	{ id: "engineering", label: "Engenharia" },
] as const;
export type GroupId = (typeof PageGroups)[number]["id"];
export const PageSections = [
	{ id: "processes", label: "Processos" },
	{ id: "brand", label: "Marca" },
	{ id: "foundations", label: "Fundamentos" },
	{ id: "components", label: "Componentes" },
] as const;
export type SectionId = (typeof PageSections)[number]["id"];
export interface PageDefinition {
	id: string;
	path: string;
	label: string;
	view: PageViewId;
	groupId?: GroupId;
	sectionId?: SectionId;
	inMenu?: boolean;
	inReading?: boolean;
}
/** URLs and editorial order have one owner; the router alone loads browser views. */
export const PageRegistry: readonly PageDefinition[] = [
	{ id: "home", path: "/", label: "Visão geral do Chama", view: "Overview" },
	{
		id: "wefit-preparation",
		path: "/preparacao-wefit",
		label: "Preparação WeFit",
		view: "InterviewPreparationPage",
		groupId: "presentation",
		inReading: false,
	},
	{
		id: "construction-story",
		path: "/apresentacao/processo",
		label: "Como construí o Chama",
		view: "ConstructionStoryPage",
		groupId: "presentation",
		inReading: false,
	},
	{
		id: "product-overview",
		path: "/product/overview",
		label: "Visão do produto",
		view: "ProductPage",
		groupId: "product",
	},
	{
		id: "product-journey",
		path: "/product/journey",
		label: "Jornada do contato",
		view: "JourneyPage",
		groupId: "product",
	},
	{
		id: "product-decisions",
		path: "/product/decisions",
		label: "Decisões",
		view: "DecisionsPage",
		groupId: "product",
	},
	{
		id: "rules",
		path: "/rules",
		label: "Regras canônicas",
		view: "RulesPage",
		groupId: "product",
		inReading: false,
	},
	{
		id: "product-delivery",
		path: "/product/delivery",
		label: "Versão atual",
		view: "DeliveryPage",
		groupId: "product",
	},
	{
		id: "product-traceability",
		path: "/product/traceability",
		label: "Critérios e rastreabilidade",
		view: "TraceabilityPage",
		groupId: "product",
	},
	{
		id: "product-backlog",
		path: "/product/backlog",
		label: "Backlog e evoluções",
		view: "BacklogPage",
		groupId: "product",
	},
	{
		id: "patterns-contact-request",
		path: "/patterns/contact-request",
		label: "Solicitar contato",
		view: "RequestPage",
		groupId: "experience",
	},
	{
		id: "patterns-return-and-confirm",
		path: "/patterns/return-and-confirm",
		label: "Retornar e confirmar",
		view: "ReturnPage",
		groupId: "experience",
	},
	{
		id: "patterns-admin-follow-up",
		path: "/patterns/admin-follow-up",
		label: "Acompanhar na operação",
		view: "AdminPage",
		groupId: "experience",
	},

	{
		id: "patterns-store-availability",
		path: "/patterns/store-availability",
		label: "Disponibilidade da loja",
		view: "ExpandedPage",
		groupId: "experience",
	},
	{
		id: "patterns-states",
		path: "/patterns/states",
		label: "Estados e transições",
		view: "ExpandedPage",
		groupId: "experience",
	},
	{
		id: "brand",
		path: "/brand",
		label: "Visão geral",
		view: "BrandPage",
		groupId: "brand",
	},
	{
		id: "creative-process",
		path: "/design/creative-process",
		label: "Processo criativo",
		view: "CreativeProcessPage",
		groupId: "brand",
	},
	{
		id: "design-evolution-entregador",
		path: "/design/evolution/entregador",
		label: "Evolução do Entregador",
		view: "CourierEvolutionPage",
		groupId: "experience",
	},
	{
		id: "brand-identidade",
		path: "/brand/identidade",
		label: "Identidade visual",
		view: "BrandPage",
		groupId: "brand",
	},
	{
		id: "brand-expressao",
		path: "/brand/expressao",
		label: "Expressão",
		view: "BrandPage",
		groupId: "brand",
	},
	{
		id: "brand-aplicacoes",
		path: "/brand/aplicacoes",
		label: "Aplicações",
		view: "BrandPage",
		groupId: "brand",
	},
	{
		id: "brand-arquivos",
		path: "/brand/arquivos",
		label: "Arquivos",
		view: "BrandPage",
		groupId: "brand",
	},
	{
		id: "brand-evolucao",
		path: "/brand/evolucao",
		label: "Evolução",
		view: "BrandPage",
		groupId: "brand",
	},
	{
		id: "foundations",
		path: "/foundations",
		label: "Visão do sistema",
		view: "FoundationPage",
		groupId: "design",
	},
	{
		id: "foundations-colors",
		path: "/foundations/colors",
		label: "Cores e temas",
		view: "FoundationPage",
		groupId: "design",
	},
	{
		id: "foundations-typography",
		path: "/foundations/typography",
		label: "Tipografia",
		view: "FoundationPage",
		groupId: "design",
	},
	{
		id: "foundations-layout",
		path: "/foundations/layout",
		label: "Composição e superfícies",
		view: "FoundationPage",
		groupId: "design",
	},
	{
		id: "foundations-iconography",
		path: "/foundations/iconography",
		label: "Iconografia",
		view: "FoundationPage",
		groupId: "design",
	},
	{
		id: "foundations-interaction",
		path: "/foundations/interaction",
		label: "Interação e movimento",
		view: "FoundationPage",
		groupId: "design",
	},
	{
		id: "engineering-process",
		path: "/engineering/process",
		label: "Ficha de inteligência artificial",
		view: "TechnicalPage",
		groupId: "engineering",
	},
	{
		id: "engineering-architecture",
		path: "/engineering/architecture",
		label: "Arquitetura e responsabilidades",
		view: "TechnicalPage",
		groupId: "engineering",
	},
	{
		id: "engineering-technologies",
		path: "/engineering/technologies",
		label: "Ficha de tecnologias",
		view: "TechnicalPage",
		groupId: "engineering",
	},
	{
		id: "engineering-loja",
		path: "/engineering/loja",
		label: "Loja: código e qualidade",
		view: "LojaEngineeringPage",
		groupId: "engineering",
	},
	{
		id: "engineering-entregador",
		path: "/engineering/entregador",
		label: "Entregador: código e qualidade",
		view: "CourierEngineeringPage",
		groupId: "engineering",
	},
	{
		id: "engineering-admin",
		path: "/engineering/admin",
		label: "Admin: código e qualidade",
		view: "AdminEngineeringPage",
		groupId: "engineering",
	},
	{
		id: "engineering-central",
		path: "/engineering/central",
		label: "Central: código e qualidade",
		view: "CentralEngineeringPage",
		groupId: "engineering",
	},
	{
		id: "brand-movimento",
		path: "/brand/movimento",
		label: "Movimento da marca",
		view: "BrandMotion",
		groupId: "brand",
		inMenu: false,
		inReading: false,
	},
];
