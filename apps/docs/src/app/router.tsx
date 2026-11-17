import {
	createRootRoute,
	createRoute,
	createRouter,
	lazyRouteComponent,
	notFound,
	redirect,
} from "@tanstack/react-router";
import { NotFound } from "../shared/components/NotFound";
import {
	BACKLOG_PATH,
	BacklogRoutes,
	backlogHref,
	backlogRoute,
	isBacklogPath,
} from "../shared/content/backlog-routes";
import { LegacyPresentationRoutes } from "../shared/content/legacy-presentation";
import { DocsRoot } from "./layout/DocsRoot";
import { ComponentEntries } from "./navigation/component-registry";
import { PageRegistry } from "./navigation/page-registry";
import { PageViews } from "./navigation/page-views";

const BacklogPage = lazyRouteComponent(
	() => import("./pages/BacklogPage/BacklogPage"),
	"BacklogPage",
);
const BacklogDetailPage = lazyRouteComponent(
	() => import("./pages/BacklogDetailPage"),
	"BacklogDetailPage",
);
const IsolatedHeader = lazyRouteComponent(
	() => import("./pages/LibraryPage/demos/IsolatedHeader"),
	"IsolatedHeader",
);
const IsolatedDashboard = lazyRouteComponent(
	() => import("./pages/LibraryPage/demos/IsolatedDashboard"),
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
		...["/components", ...ComponentEntries.map((entry) => entry.path)].map(
			(path) =>
				createRoute({
					getParentRoute: () => rootRoute,
					path,
					beforeLoad: () => {
						throw redirect({ to: "/foundations", replace: true });
					},
				}),
		),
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
		createRoute({
			getParentRoute: () => rootRoute,
			path: "/patterns/operational-support",
			beforeLoad: ({ location }) => {
				throw redirect({
					to: "/product/backlog/apoio-operacional",
					hash: location.hash.startsWith("diagram-")
						? location.hash
						: "apoio-ciencia",
					replace: true,
				});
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
