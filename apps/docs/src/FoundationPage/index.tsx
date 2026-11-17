import { useLocation } from "@tanstack/react-router";
import { FoundationColors } from "./Colors";
import { FoundationComposition } from "./Composition";
import { FoundationIconography } from "./Iconography";
import { FoundationInteraction } from "./Interaction";
import { FoundationsOverview } from "./Overview";
import { FoundationTypography } from "./Typography";

export function FoundationPage() {
	const path = useLocation({ select: (location) => location.pathname });
	switch (path) {
		case "/foundations/colors":
			return <FoundationColors />;
		case "/foundations/typography":
			return <FoundationTypography />;
		case "/foundations/layout":
			return <FoundationComposition />;
		case "/foundations/iconography":
			return <FoundationIconography />;
		case "/foundations/interaction":
			return <FoundationInteraction />;
		default:
			return <FoundationsOverview />;
	}
}
