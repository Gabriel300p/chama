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
import { ContactRuntimeProvider } from "./app/providers/ContactRuntimeProvider";
import { DemoPage } from "./DemoPage";
import { FilterSchema } from "./hooks/useFilters";
import "@chama/ui/styles.css";
import "./styles.css";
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
	component: DemoPage,
});
const router = createRouter({
 basepath: import.meta.env.BASE_URL,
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
		<ContactRuntimeProvider>
			<RouterProvider router={router} />
		</ContactRuntimeProvider>
	</StrictMode>,
);
