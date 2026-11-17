import {
	createRootRoute,
	createRoute,
	createRouter,
	lazyRouteComponent,
	notFound,
	redirect,
} from "@tanstack/react-router";
import {
	BACKLOG_PATH,
	BacklogRoutes,
	backlogHref,
	backlogRoute,
	isBacklogPath,
} from "../content/backlog-routes";
import { LegacyPresentationRoutes } from "../content/legacy-presentation";
import { NotFound } from "../NotFound";
import { PageRegistry } from "../page-registry";
import { PageViews } from "../page-views";
import { DocsRoot } from "./layout/DocsRoot";

const BacklogPage = lazyRouteComponent(
	() => import("../app/pages/BacklogPage/BacklogPage"),
	"BacklogPage",
);
const BacklogDetailPage = lazyRouteComponent(
	() => import("../app/pages/BacklogDetailPage"),
	"BacklogDetailPage",
);
const IsolatedHeader = lazyRouteComponent(
	() => import("../app/pages/LibraryPage/demos/IsolatedHeader"),
	"IsolatedHeader",
);
const IsolatedDashboard = lazyRouteComponent(
	() => import("../app/pages/LibraryPage/demos/IsolatedDashboard"),
	"IsolatedDashboard",
);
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
	...PageRegistry.filter((page) => page.path !== BACKLOG_PATH).map(
		({ path, view }) => ({ path, component: PageViews[view] }),
	),
	{ path: "/examples/app-home-header", component: IsolatedHeader },
	{ path: "/examples/dashboard-shell", component: IsolatedDashboard },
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

export { router };
