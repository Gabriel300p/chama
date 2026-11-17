import {
	createRootRoute,
	createRoute,
	createRouter,
	lazyRouteComponent,
	Outlet,
} from "@tanstack/react-router";
import { App } from "../app/App";

const rootRoute = createRootRoute({ component: Outlet });

const indexRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/",
	component: App,
	validateSearch: (search: Record<string, unknown>) => search,
});
const demoRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/__demo",
	component: lazyRouteComponent(() => import("@chama/demo"), "DemoControls"),
});
const router = createRouter({
	basepath: import.meta.env.BASE_URL,
	routeTree: rootRoute.addChildren([indexRoute, demoRoute]),
});

export { router };
