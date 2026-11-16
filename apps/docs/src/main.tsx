import {
	createRootRoute,
	createRoute,
	createRouter,
	lazyRouteComponent,
	notFound,
	Outlet,
	RouterProvider,
	redirect,
	useLocation,
} from "@tanstack/react-router";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ButtonPage } from "./ButtonPage";
import {
	BACKLOG_PATH,
	BacklogRoutes,
	backlogHref,
	backlogRoute,
	isBacklogPath,
} from "./content/backlog-routes";
import { LegacyPresentationRoutes } from "./content/legacy-presentation";
import { DecisionsPage } from "./DecisionsPage";
import { FoundationPage } from "./FoundationPage";
import { NotFound } from "./NotFound";
import { Overview } from "./Overview";
import { ProductPage } from "./ProductPage";
import { RulesPage } from "./RulesPage";
import { Shell } from "./Shell";
import "./theme.css";
import "@chama/ui/brand-theme.css";
import "./styles.css";
import "./editorial.css";
const TechnicalPage = lazyRouteComponent(
	() => import("./TechnicalPage"),
	"TechnicalPage",
);
const AdminEngineeringPage = lazyRouteComponent(
	() => import("./AdminEngineeringPage"),
	"AdminEngineeringPage",
);
const LojaEngineeringPage = lazyRouteComponent(
	() => import("./LojaEngineeringPage"),
	"LojaEngineeringPage",
);
const CourierEngineeringPage = lazyRouteComponent(
	() => import("./CourierEngineeringPage"),
	"CourierEngineeringPage",
);
const CourierEvolutionPage = lazyRouteComponent(
	() => import("./CourierEvolutionPage"),
	"CourierEvolutionPage",
);
const JourneyPage = lazyRouteComponent(
	() => import("./JourneyPage"),
	"JourneyPage",
);
const RequestPage = lazyRouteComponent(
	() => import("./RequestPage"),
	"RequestPage",
);
const ReturnPage = lazyRouteComponent(
	() => import("./ReturnPage"),
	"ReturnPage",
);
const AdminPage = lazyRouteComponent(() => import("./AdminPage"), "AdminPage");
const DeliveryPage = lazyRouteComponent(
	() => import("./DeliveryPage"),
	"DeliveryPage",
);
const BacklogPage = lazyRouteComponent(
	() => import("./BacklogPage"),
	"BacklogPage",
);
const BacklogDetailPage = lazyRouteComponent(
	() => import("./BacklogDetailPage"),
	"BacklogDetailPage",
);
const ExpandedPage = lazyRouteComponent(
	() => import("./ExpandedPage"),
	"ExpandedPage",
);
const TraceabilityPage = lazyRouteComponent(
	() => import("./TraceabilityPage"),
	"TraceabilityPage",
);
const InputPage = lazyRouteComponent(() => import("./InputPage"), "InputPage");
const StatusPage = lazyRouteComponent(
	() => import("./StatusPage"),
	"StatusPage",
);
const FeedbackPage = lazyRouteComponent(
	() => import("./FeedbackPage"),
	"FeedbackPage",
);
const BrandMotion = lazyRouteComponent(
	() => import("./BrandMotion"),
	"BrandMotion",
);
const BrandPage = lazyRouteComponent(() => import("./BrandPage"), "BrandPage");
const LibraryPage = lazyRouteComponent(
	() => import("./LibraryPage"),
	"LibraryPage",
);
const IsolatedHeader = lazyRouteComponent(
	() => import("./LibraryPage/demos"),
	"IsolatedHeader",
);
const IsolatedDashboard = lazyRouteComponent(
	() => import("./LibraryPage/demos"),
	"IsolatedDashboard",
);
function DocsRoot() {
	const path = useLocation({ select: (location) => location.pathname });
	return path.startsWith("/examples/") ? <Outlet /> : <Shell />;
}
const rootRoute = createRootRoute({
	component: DocsRoot,
	notFoundComponent: NotFound,
});
const LegacyBrandRoutes = [
	{
		path: "/brand/logotipo",
		to: "/brand/identidade",
		hash: "logotipo",
		anchors: {
			assinaturas: "logotipo",
			protecao: "protecao",
			cuidados: "cuidados",
		},
	},
	{ path: "/brand/cores", to: "/brand/identidade", hash: "cores", anchors: {} },
	{
		path: "/brand/tipografia",
		to: "/brand/identidade",
		hash: "tipografia",
		anchors: {},
	},
	{
		path: "/brand/grafismos",
		to: "/brand/expressao",
		hash: "grafismos",
		anchors: { uso: "uso" },
	},
];
const Pages = [
	{ path: "/brand/movimento", component: BrandMotion },
	{ path: "/engineering/process", component: TechnicalPage },
	{ path: "/engineering/architecture", component: TechnicalPage },
	{ path: "/engineering/technologies", component: TechnicalPage },
	{ path: "/engineering/entregador", component: CourierEngineeringPage },
	{ path: "/engineering/admin", component: AdminEngineeringPage },
	{ path: "/engineering/loja", component: LojaEngineeringPage },
	{ path: "/design/evolution/entregador", component: CourierEvolutionPage },
	...[
		"/brand/identidade",
		"/brand/expressao",
		"/brand/evolucao",
		"/brand/aplicacoes",
		"/brand/arquivos",
	].map((path) => ({ path, component: BrandPage })),
	...[
		"/foundations/colors",
		"/foundations/typography",
		"/foundations/layout",
		"/foundations/interaction",
	].map((path) => ({ path, component: FoundationPage })),
	...[
		"/components",
		"/components/brand",
		"/components/select",
		"/components/textarea",
		"/components/field",
		"/components/modal",
		"/components/pagination",
		"/components/metric-card",
		"/components/contact-detail",
		"/components/app-home-header",
		"/components/dashboard-shell",
		"/components/state-transition",
		"/components/data-table",
		"/components/data-pagination",
		"/components/text-filter",
		"/components/select-filter",
		"/components/filter-toolbar",
		"/components/column-visibility",
		"/components/export-csv",
		"/components/toast",
		"/components/service-notice",
	].map((path) => ({ path, component: LibraryPage })),
	{ path: "/examples/app-home-header", component: IsolatedHeader },
	{ path: "/examples/dashboard-shell", component: IsolatedDashboard },
	{ path: "/product/traceability", component: TraceabilityPage },
	{ path: "/components/input", component: InputPage },
	{ path: "/components/status", component: StatusPage },
	{ path: "/components/feedback", component: FeedbackPage },
	...[
		"/patterns/operational-support",
		"/patterns/store-availability",
		"/patterns/states",
	].map((path) => ({ path, component: ExpandedPage })),
	{ path: "/product/overview", component: ProductPage },
	{ path: "/product/journey", component: JourneyPage },
	{ path: "/product/decisions", component: DecisionsPage },
	{ path: "/product/delivery", component: DeliveryPage },
	{ path: "/patterns/return-and-confirm", component: ReturnPage },
	{ path: "/patterns/admin-follow-up", component: AdminPage },
	{ path: "/", component: Overview },
	{ path: "/brand", component: BrandPage },
	{ path: "/foundations", component: FoundationPage },
	{ path: "/components/button", component: ButtonPage },
	{ path: "/patterns/contact-request", component: RequestPage },
	{ path: "/rules", component: RulesPage },
];
const router = createRouter({
	scrollRestoration: ({ location }) => isBacklogPath(location.pathname),
	scrollRestorationBehavior: "instant",
	routeTree: rootRoute.addChildren([
		...LegacyPresentationRoutes.map(({ path, to }) =>
			createRoute({
				getParentRoute: () => rootRoute,
				path,
				beforeLoad: ({ location }) => {
					if (location.pathname !== path) throw notFound();
					throw redirect({ to, replace: true });
				},
			}),
		),
		createRoute({
			getParentRoute: () => rootRoute,
			path: BACKLOG_PATH,
			component: BacklogPage,
			beforeLoad: ({ location }) => {
				const legacy = backlogRoute(location.hash);
				if (legacy)
					throw redirect({ to: backlogHref(legacy.id), replace: true });
			},
		}),
		createRoute({
			getParentRoute: () => rootRoute,
			path: "/product/backlog/$slug",
			component: BacklogDetailPage,
			beforeLoad: ({ params }) => {
				if (!BacklogRoutes.some((item) => item.slug === params.slug))
					throw notFound();
			},
		}),
		...LegacyBrandRoutes.map(({ path, to, hash, anchors }) =>
			createRoute({
				getParentRoute: () => rootRoute,
				path,
				beforeLoad: ({ location }) => {
					throw redirect({
						to,
						hash: (anchors as Record<string, string>)[location.hash] ?? hash,
						replace: true,
					});
				},
			}),
		),
		...Pages.map((page) =>
			createRoute({ getParentRoute: () => rootRoute, ...page }),
		),
		createRoute({
			getParentRoute: () => rootRoute,
			path: "/product/evolution/entregador",
			beforeLoad: ({ location }) => {
				throw redirect({
					to: "/design/evolution/entregador",
					hash: location.hash,
					replace: true,
				});
			},
		}),
	]),
});
const container = document.getElementById("root");
if (!container) throw new Error("Elemento raiz ausente");
createRoot(container).render(
	<StrictMode>
		<RouterProvider router={router} />
	</StrictMode>,
);
