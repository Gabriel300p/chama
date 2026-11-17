import {
	createRootRoute,
	createRoute,
	createRouter,
	lazyRouteComponent,
	redirect,
} from "@tanstack/react-router";
import { resolveDirectorySearch } from "../features/directory/index";
import { AdminLayout } from "./layout/AdminLayout";
import { AdminDemoPage } from "./pages/AdminDemoPage";
import { AdminSearchSchema } from "./search";

const rootRoute = createRootRoute({
	component: AdminLayout,
	validateSearch: (search: Record<string, unknown>) => ({
		...search,
		...AdminSearchSchema.parse(search),
	}),
});
const indexRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/",
	component: lazyRouteComponent(
		() => import("../features/dashboard/index"),
		"DashboardPage",
	),
	beforeLoad: ({ search }) => {
		if (search.view === "contacts" || search.view === "activity")
			throw redirect({
				to: "/contatos",
				search: { ...search, view: undefined },
				replace: true,
			});
	},
});
const contactsRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/contatos",
	component: lazyRouteComponent(
		() => import("../features/contacts/index"),
		"ContactsPage",
	),
});
const activityRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/atividade",
	beforeLoad: ({ search }) => {
		throw redirect({
			to: "/contatos",
			search: {
				scenario: search.scenario,
				settingsScenario: search.settingsScenario,
				period: search.period,
			},
			replace: true,
		});
	},
});
const storesRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/lojas",
	validateSearch: resolveDirectorySearch,
	component: lazyRouteComponent(
		() => import("../features/directory/index"),
		"StoresPage",
	),
});
const couriersRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/entregadores",
	validateSearch: resolveDirectorySearch,
	component: lazyRouteComponent(
		() => import("../features/directory/index"),
		"CouriersPage",
	),
});
const settingsRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/configuracoes",
	component: lazyRouteComponent(
		() => import("../features/settings/index"),
		"SettingsPage",
	),
});
const demoRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/__demo",
	component: AdminDemoPage,
});
const router = createRouter({
	basepath: import.meta.env.BASE_URL,
	routeTree: rootRoute.addChildren([
		indexRoute,
		contactsRoute,
		activityRoute,
		storesRoute,
		couriersRoute,
		settingsRoute,
		demoRoute,
	]),
	scrollRestoration: true,
	scrollToTopSelectors: ["#admin-scroll"],
	defaultNotFoundComponent: () => (
		<div className="rounded-2xl bg-card p-8">
			<h1 className="max-760:text-size-2xl themed:font-brand-heading themed:font-display font-display">
				Página não encontrada
			</h1>
			<a
				className="mt-4 inline-flex min-h-12 items-center underline"
				href={import.meta.env.BASE_URL}
			>
				Voltar à visão geral
			</a>
		</div>
	),
});
export { router };
