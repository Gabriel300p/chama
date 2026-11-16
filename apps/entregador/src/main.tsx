import { DemoControls, DemoProvider, type DemoScenario } from "@chama/demo";
import {
	createRootRoute,
	createRoute,
	createRouter,
	Outlet,
	RouterProvider,
} from "@tanstack/react-router";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "@chama/ui/styles.css";
import "./styles.css";
const Params = new URLSearchParams(location.search);
const scenario = Params.get("scenario");
const allowed: DemoScenario[] = [
	"normal",
	"empty",
	"loading",
	"error",
	"incoming",
	"long",
];
const selected = allowed.find((value) => value === scenario) ?? "normal";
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
	component: DemoControls,
});
const router = createRouter({
	routeTree: rootRoute.addChildren([indexRoute, demoRoute]),
});
const container = document.getElementById("root");
if (!container) throw new Error("Elemento raiz ausente");
createRoot(container).render(
	<StrictMode>
		<DemoProvider scenario={selected}>
			<RouterProvider router={router} />
		</DemoProvider>
	</StrictMode>,
);
