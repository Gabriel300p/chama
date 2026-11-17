import { lazyRouteComponent } from "@tanstack/react-router";
import { Overview } from "./Overview";
/** Routing owns view imports; metadata stays usable without executing browser modules. */
export const PageViews = {
	Overview,
	TechnicalPage: lazyRouteComponent(
		() => import("./TechnicalPage"),
		"TechnicalPage",
	),
	AdminEngineeringPage: lazyRouteComponent(
		() => import("./AdminEngineeringPage"),
		"AdminEngineeringPage",
	),
	LojaEngineeringPage: lazyRouteComponent(
		() => import("./LojaEngineeringPage"),
		"LojaEngineeringPage",
	),
	CourierEngineeringPage: lazyRouteComponent(
		() => import("./CourierEngineeringPage"),
		"CourierEngineeringPage",
	),
	CentralEngineeringPage: lazyRouteComponent(
		() => import("./CentralEngineeringPage"),
		"CentralEngineeringPage",
	),
	CourierEvolutionPage: lazyRouteComponent(
		() => import("./CourierEvolutionPage"),
		"CourierEvolutionPage",
	),
	JourneyPage: lazyRouteComponent(() => import("./JourneyPage"), "JourneyPage"),
	RequestPage: lazyRouteComponent(() => import("./RequestPage"), "RequestPage"),
	ReturnPage: lazyRouteComponent(() => import("./ReturnPage"), "ReturnPage"),
	AdminPage: lazyRouteComponent(() => import("./AdminPage"), "AdminPage"),
	DeliveryPage: lazyRouteComponent(
		() => import("./DeliveryPage"),
		"DeliveryPage",
	),
	BacklogPage: lazyRouteComponent(() => import("./BacklogPage"), "BacklogPage"),
	ExpandedPage: lazyRouteComponent(
		() => import("./ExpandedPage"),
		"ExpandedPage",
	),
	TraceabilityPage: lazyRouteComponent(
		() => import("./TraceabilityPage"),
		"TraceabilityPage",
	),
	BrandMotion: lazyRouteComponent(() => import("./BrandMotion"), "BrandMotion"),
	BrandPage: lazyRouteComponent(() => import("./BrandPage"), "BrandPage"),
	ComponentCatalog: lazyRouteComponent(
		() => import("./LibraryPage/ComponentCatalog"),
		"ComponentCatalog",
	),
	FoundationPage: lazyRouteComponent(
		() => import("./FoundationPage"),
		"FoundationPage",
	),
	ProductPage: lazyRouteComponent(() => import("./ProductPage"), "ProductPage"),
	DecisionsPage: lazyRouteComponent(
		() => import("./DecisionsPage"),
		"DecisionsPage",
	),
	RulesPage: lazyRouteComponent(() => import("./RulesPage"), "RulesPage"),
	ButtonPage: lazyRouteComponent(() => import("./ButtonPage"), "ButtonPage"),
	InputPage: lazyRouteComponent(() => import("./InputPage"), "InputPage"),
	StatusPage: lazyRouteComponent(() => import("./StatusPage"), "StatusPage"),
	FeedbackPage: lazyRouteComponent(
		() => import("./FeedbackPage"),
		"FeedbackPage",
	),
	LibraryPage: lazyRouteComponent(() => import("./LibraryPage"), "LibraryPage"),
};
export type PageViewId = keyof typeof PageViews;
