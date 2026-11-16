import { DemoControls } from "@chama/demo";
import {
	createRootRoute,
	createRoute,
	createRouter,
	Outlet,
	RouterProvider,
} from "@tanstack/react-router";
import { StrictMode } from "react";
import { preload } from "react-dom";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { ContactRuntimeProvider } from "./app/providers/ContactRuntimeProvider";
import emptyArt from "./assets/empty-3d.webp";
import { pwaInstaller } from "./InstallApp/installer";
import "@chama/ui/styles.css";
import "./courier.css";
import "./PushNotifications/styles.css";
import "./QrCode/styles.css";
const rootRoute = createRootRoute({ component: Outlet });
const stopInstallCapture = pwaInstaller.start();
import.meta.hot?.dispose(stopInstallCapture);
preload(emptyArt, { as: "image", fetchPriority: "high" });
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
	basepath: import.meta.env.BASE_URL,
	routeTree: rootRoute.addChildren([indexRoute, demoRoute]),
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
