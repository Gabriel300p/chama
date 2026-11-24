import { lazyRouteComponent } from "@tanstack/react-router";
import { Overview } from "../pages/Overview";
/** Routing owns view imports; metadata stays usable without executing browser modules. */
export const PageViews = {
	Overview,
	FirstVersionPage: lazyRouteComponent(
		() => import("../../features/visual-history"),
		"FirstVersionPage",
	),
	StoreEvolutionPage: lazyRouteComponent(
		() => import("../../features/visual-history"),
		"StoreEvolutionPage",
	),
	AdminEvolutionPage: lazyRouteComponent(
		() => import("../../features/visual-history"),
		"AdminEvolutionPage",
	),
	PresentationPage: lazyRouteComponent(
		() => import("../../features/presentation"),
		"PresentationPage",
	),
	ConstructionStoryPage: lazyRouteComponent(
		() => import("../../features/construction-story"),
		"ConstructionStoryPage",
	),
	InterviewPreparationPage: lazyRouteComponent(
		() => import("../../features/interview-preparation"),
		"InterviewPreparationPage",
	),
	CreativeProcessPage: lazyRouteComponent(
		() => import("../../features/creative-process"),
		"CreativeProcessPage",
	),
	TechnicalPage: lazyRouteComponent(
		() => import("../pages/TechnicalPage/TechnicalPage"),
		"TechnicalPage",
	),
	AdminEngineeringPage: lazyRouteComponent(
		() => import("../pages/AdminEngineeringPage/AdminEngineeringPage"),
		"AdminEngineeringPage",
	),
	LojaEngineeringPage: lazyRouteComponent(
		() => import("../pages/LojaEngineeringPage/LojaEngineeringPage"),
		"LojaEngineeringPage",
	),
	CourierEngineeringPage: lazyRouteComponent(
		() => import("../pages/CourierEngineeringPage/CourierEngineeringPage"),
		"CourierEngineeringPage",
	),
	CentralEngineeringPage: lazyRouteComponent(
		() => import("../pages/CentralEngineeringPage"),
		"CentralEngineeringPage",
	),
	CourierEvolutionPage: lazyRouteComponent(
		() => import("../pages/CourierEvolutionPage/CourierEvolutionPage"),
		"CourierEvolutionPage",
	),
	JourneyPage: lazyRouteComponent(
		() => import("../pages/ExpandedPage"),
		"ExpandedPage",
	),
	RequestPage: lazyRouteComponent(
		() => import("../pages/RequestPage"),
		"RequestPage",
	),
	ReturnPage: lazyRouteComponent(
		() => import("../pages/ExpandedPage"),
		"ExpandedPage",
	),
	AdminPage: lazyRouteComponent(
		() => import("../pages/ExpandedPage"),
		"ExpandedPage",
	),
	DeliveryPage: lazyRouteComponent(
		() => import("../pages/DeliveryPage"),
		"DeliveryPage",
	),
	BacklogPage: lazyRouteComponent(
		() => import("../pages/BacklogPage/BacklogPage"),
		"BacklogPage",
	),
	ExpandedPage: lazyRouteComponent(
		() => import("../pages/ExpandedPage"),
		"ExpandedPage",
	),
	TraceabilityPage: lazyRouteComponent(
		() => import("../pages/TraceabilityPage"),
		"TraceabilityPage",
	),
	BrandMotion: lazyRouteComponent(
		() => import("../../shared/components/BrandMotion/BrandMotion"),
		"BrandMotion",
	),
	BrandPage: lazyRouteComponent(
		() => import("../../shared/components/BrandChapters/BrandChapters"),
		"BrandChapters",
	),
	ComponentCatalog: lazyRouteComponent(
		() => import("../pages/LibraryPage/ComponentCatalog"),
		"ComponentCatalog",
	),
	FoundationPage: lazyRouteComponent(
		() => import("../pages/FoundationPage/FoundationPage"),
		"FoundationPage",
	),
	ProductPage: lazyRouteComponent(
		() => import("../pages/ProductPage"),
		"ProductPage",
	),
	DecisionsPage: lazyRouteComponent(
		() => import("../pages/DecisionsPage"),
		"DecisionsPage",
	),
	RulesPage: lazyRouteComponent(
		() => import("../pages/RulesPage"),
		"RulesPage",
	),
	ButtonPage: lazyRouteComponent(
		() => import("../pages/ButtonPage"),
		"ButtonPage",
	),
	InputPage: lazyRouteComponent(
		() => import("../pages/InputPage"),
		"InputPage",
	),
	StatusPage: lazyRouteComponent(
		() => import("../pages/StatusPage"),
		"StatusPage",
	),
	FeedbackPage: lazyRouteComponent(
		() => import("../pages/FeedbackPage"),
		"FeedbackPage",
	),
	LibraryPage: lazyRouteComponent(
		() => import("../pages/LibraryPage/LibraryPage"),
		"LibraryPage",
	),
};
export type PageViewId = keyof typeof PageViews;
