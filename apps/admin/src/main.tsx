import { DemoControls, DemoProvider, type DemoScenario } from "@chama/demo";
import {
	createRootRoute,
	createRoute,
	createRouter,
	RouterProvider,
	redirect,
} from "@tanstack/react-router";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { FilterSchema } from "./hooks/useFilters";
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
const rootRoute = createRootRoute({ component: App });
const indexRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/",
	beforeLoad: ({ search }) => {
		if (search.view === "contacts" || search.view === "activity")
			throw redirect({
				to: search.view === "contacts" ? "/contatos" : "/atividade",
				search: { ...search, view: undefined },
				replace: true,
			});
	},
	validateSearch: (search: Record<string, unknown>) => ({
		...search,
		...FilterSchema.parse(search),
	}),
});
const contactsRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/contatos",
	validateSearch: (search: Record<string, unknown>) => ({
		...search,
		...FilterSchema.parse(search),
	}),
});
const activityRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/atividade",
	validateSearch: (search: Record<string, unknown>) => ({
		...search,
		...FilterSchema.parse(search),
	}),
});
const demoRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/__demo",
	component: DemoControls,
});
const router = createRouter({
	routeTree: rootRoute.addChildren([
		indexRoute,
		contactsRoute,
		activityRoute,
		demoRoute,
	]),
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
