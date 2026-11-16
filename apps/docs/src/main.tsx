import {
	createRootRoute,
	createRoute,
	createRouter,
	lazyRouteComponent,
	RouterProvider,
} from "@tanstack/react-router";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ButtonPage } from "./ButtonPage";
import { DecisionsPage } from "./DecisionsPage";
import { FoundationPage } from "./FoundationPage";
import { NotFound } from "./NotFound";
import { Overview } from "./Overview";
import { ProductPage } from "./ProductPage";
import { RulesPage } from "./RulesPage";
import { Shell } from "./Shell";
import "@chama/ui/styles.css";
import "./styles.css";
const JourneyPage = lazyRouteComponent(
	() => import("./JourneyPage"),
	"JourneyPage",
);
const RequestPage = lazyRouteComponent(
	() => import("./RequestPage"),
	"RequestPage",
);
const ReturnPage = lazyRouteComponent(
	() => import("./ReturnPage"),
	"ReturnPage",
);
const AdminPage = lazyRouteComponent(() => import("./AdminPage"), "AdminPage");
const DeliveryPage = lazyRouteComponent(
	() => import("./DeliveryPage"),
	"DeliveryPage",
);
const ExpandedPage = lazyRouteComponent(
	() => import("./ExpandedPage"),
	"ExpandedPage",
);
const TraceabilityPage = lazyRouteComponent(
	() => import("./TraceabilityPage"),
	"TraceabilityPage",
);
const InputPage = lazyRouteComponent(() => import("./InputPage"), "InputPage");
const StatusPage = lazyRouteComponent(
	() => import("./StatusPage"),
	"StatusPage",
);
const FeedbackPage = lazyRouteComponent(
	() => import("./FeedbackPage"),
	"FeedbackPage",
);
const BrandPage = lazyRouteComponent(() => import("./BrandPage"), "BrandPage");
const rootRoute = createRootRoute({
	component: Shell,
	notFoundComponent: NotFound,
});
const Pages = [
	{ path: "/product/traceability", component: TraceabilityPage },
	{ path: "/components/input", component: InputPage },
	{ path: "/components/status", component: StatusPage },
	{ path: "/components/feedback", component: FeedbackPage },
	...[
		"/patterns/operational-support",
		"/patterns/store-availability",
		"/patterns/states",
		"/engineering/architecture",
	].map((path) => ({ path, component: ExpandedPage })),
	{ path: "/product/overview", component: ProductPage },
	{ path: "/product/journey", component: JourneyPage },
	{ path: "/product/decisions", component: DecisionsPage },
	{ path: "/product/delivery", component: DeliveryPage },
	{ path: "/patterns/return-and-confirm", component: ReturnPage },
	{ path: "/patterns/admin-follow-up", component: AdminPage },
	{ path: "/", component: Overview },
	{ path: "/brand", component: BrandPage },
	{ path: "/foundations", component: FoundationPage },
	{ path: "/components/button", component: ButtonPage },
	{ path: "/patterns/contact-request", component: RequestPage },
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
