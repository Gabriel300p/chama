import {
	createRootRoute,
	createRoute,
	createRouter,
	RouterProvider,
} from "@tanstack/react-router";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrandPage } from "./BrandPage";
import { ButtonPage } from "./ButtonPage";
import { ContactPattern } from "./ContactPattern";
import { FoundationPage } from "./FoundationPage";
import { NotFound } from "./NotFound";
import { Overview } from "./Overview";
import { RulesPage } from "./RulesPage";
import { Shell } from "./Shell";
import "@chama/ui/styles.css";
import "./styles.css";
const rootRoute = createRootRoute({
	component: Shell,
	notFoundComponent: NotFound,
});
const Pages = [
	{ path: "/", component: Overview },
	{ path: "/brand", component: BrandPage },
	{ path: "/foundations", component: FoundationPage },
	{ path: "/components/button", component: ButtonPage },
	{ path: "/patterns/contact-request", component: ContactPattern },
	{ path: "/rules", component: RulesPage },
];
const router = createRouter({
	routeTree: rootRoute.addChildren(
		Pages.map((page) =>
			createRoute({ getParentRoute: () => rootRoute, ...page }),
		),
	),
});
const container = document.getElementById("root");
if (!container) throw new Error("Elemento raiz ausente");
createRoot(container).render(
	<StrictMode>
		<RouterProvider router={router} />
	</StrictMode>,
);
