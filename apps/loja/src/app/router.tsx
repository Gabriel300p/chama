import { DemoControls } from "@chama/demo";
import {
	createRootRoute,
	createRoute,
	createRouter,
	lazyRouteComponent,
	Outlet,
} from "@tanstack/react-router";
import {
	RequesterPage,
	RequesterSearchSchema,
} from "../features/requests/index";
import { RequesterLayout } from "./layout/RequesterLayout";

const rootRoute = createRootRoute({
	component: Outlet,
	validateSearch: RequesterSearchSchema.parse,
});
const layoutRoute = createRoute({
	getParentRoute: () => rootRoute,
	id: "requester",
	component: RequesterLayout,
});
const indexRoute = createRoute({
	getParentRoute: () => layoutRoute,
	path: "/",
	component: RequesterPage,
});
const historyRoute = createRoute({
	getParentRoute: () => layoutRoute,
	path: "/contatos",
	component: lazyRouteComponent(
		() => import("../features/requests/pages/HistoryPage"),
		"HistoryPage",
	),
});
const demoRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/__demo",
	component: DemoControls,
});
const router = createRouter({
	basepath: import.meta.env.BASE_URL,
	routeTree: rootRoute.addChildren([
		layoutRoute.addChildren([indexRoute, historyRoute]),
		demoRoute,
	]),
});
export { router };

declare module "@tanstack/react-router" {
	interface Register {
		router: typeof router;
	}
}
