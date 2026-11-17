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
import { ComponentEntries } from "./component-registry";
import {
	BACKLOG_PATH,
	BacklogRoutes,
	backlogHref,
	backlogRoute,
	isBacklogPath,
} from "./content/backlog-routes";
import { LegacyPresentationRoutes } from "./content/legacy-presentation";
import { MotionPreferenceProvider } from "./motion-preference/MotionPreferenceProvider";
import { NotFound } from "./NotFound";
import { PageRegistry } from "./page-registry";
import { PageViews } from "./page-views";
import { Shell } from "./Shell";
import "./theme.css";
import "@chama/ui/brand-theme.css";
import "./styles.css";
import "./editorial.css";
const BacklogPage = lazyRouteComponent(
	() => import("./BacklogPage"),
	"BacklogPage",
);
const BacklogDetailPage = lazyRouteComponent(
	() => import("./BacklogDetailPage"),
	"BacklogDetailPage",
);
const IsolatedHeader = lazyRouteComponent(
	() => import("./LibraryPage/demos/IsolatedHeader"),
	"IsolatedHeader",
);
const IsolatedDashboard = lazyRouteComponent(
	() => import("./LibraryPage/demos/IsolatedDashboard"),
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
		createRoute({
			getParentRoute: () => rootRoute,
			path: "/components",
			beforeLoad: () => {
				throw redirect({ to: "/foundations", replace: true });
			},
		}),
		...ComponentEntries.map(({ path }) =>
			createRoute({
				getParentRoute: () => rootRoute,
				path,
				beforeLoad: () => {
					throw redirect({ to: "/foundations", replace: true });
				},
			}),
		),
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
		<MotionPreferenceProvider>
			<RouterProvider router={router} />
		</MotionPreferenceProvider>
	</StrictMode>,
);
