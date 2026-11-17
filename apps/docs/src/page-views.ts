import { lazyRouteComponent } from "@tanstack/react-router";
import { Overview } from "./app/pages/Overview";
/** Routing owns view imports; metadata stays usable without executing browser modules. */
export const PageViews = {
	Overview,
	TechnicalPage: lazyRouteComponent(
		() => import("./app/pages/TechnicalPage/TechnicalPage"),
		"TechnicalPage",
	),
	AdminEngineeringPage: lazyRouteComponent(
		() => import("./app/pages/AdminEngineeringPage/AdminEngineeringPage"),
		"AdminEngineeringPage",
	),
	LojaEngineeringPage: lazyRouteComponent(
		() => import("./app/pages/LojaEngineeringPage/LojaEngineeringPage"),
		"LojaEngineeringPage",
	),
	CourierEngineeringPage: lazyRouteComponent(
		() => import("./app/pages/CourierEngineeringPage/CourierEngineeringPage"),
		"CourierEngineeringPage",
	),
	CentralEngineeringPage: lazyRouteComponent(
		() => import("./app/pages/CentralEngineeringPage"),
		"CentralEngineeringPage",
	),
	CourierEvolutionPage: lazyRouteComponent(
		() => import("./app/pages/CourierEvolutionPage/CourierEvolutionPage"),
		"CourierEvolutionPage",
	),
	JourneyPage: lazyRouteComponent(
		() => import("./app/pages/JourneyPage/index"),
		"JourneyPage",
	),
	RequestPage: lazyRouteComponent(
		() => import("./app/pages/RequestPage"),
		"RequestPage",
	),
	ReturnPage: lazyRouteComponent(
		() => import("./app/pages/ReturnPage/index"),
		"ReturnPage",
	),
	AdminPage: lazyRouteComponent(
		() => import("./app/pages/AdminPage/index"),
		"AdminPage",
	),
	DeliveryPage: lazyRouteComponent(
		() => import("./app/pages/DeliveryPage"),
		"DeliveryPage",
	),
	BacklogPage: lazyRouteComponent(
		() => import("./app/pages/BacklogPage/BacklogPage"),
		"BacklogPage",
	),
	ExpandedPage: lazyRouteComponent(
		() => import("./app/pages/ExpandedPage"),
		"ExpandedPage",
	),
	TraceabilityPage: lazyRouteComponent(
		() => import("./app/pages/TraceabilityPage"),
		"TraceabilityPage",
	),
	BrandMotion: lazyRouteComponent(
		() => import("./BrandMotion/BrandMotion"),
		"BrandMotion",
	),
	BrandPage: lazyRouteComponent(
		() => import("./app/pages/BrandPage/index"),
		"BrandPage",
	),
	ComponentCatalog: lazyRouteComponent(
		() => import("./app/pages/LibraryPage/ComponentCatalog"),
		"ComponentCatalog",
	),
	FoundationPage: lazyRouteComponent(
		() => import("./app/pages/FoundationPage"),
		"FoundationPage",
	),
	ProductPage: lazyRouteComponent(
		() => import("./app/pages/ProductPage"),
		"ProductPage",
	),
	DecisionsPage: lazyRouteComponent(
		() => import("./app/pages/DecisionsPage"),
		"DecisionsPage",
	),
	RulesPage: lazyRouteComponent(
		() => import("./app/pages/RulesPage"),
		"RulesPage",
	),
	ButtonPage: lazyRouteComponent(
		() => import("./app/pages/ButtonPage"),
		"ButtonPage",
	),
	InputPage: lazyRouteComponent(
		() => import("./app/pages/InputPage"),
		"InputPage",
	),
	StatusPage: lazyRouteComponent(
		() => import("./app/pages/StatusPage"),
		"StatusPage",
	),
	FeedbackPage: lazyRouteComponent(
		() => import("./app/pages/FeedbackPage"),
		"FeedbackPage",
	),
	LibraryPage: lazyRouteComponent(
		() => import("./app/pages/LibraryPage/LibraryPage"),
		"LibraryPage",
	),
};
export type PageViewId = keyof typeof PageViews;
