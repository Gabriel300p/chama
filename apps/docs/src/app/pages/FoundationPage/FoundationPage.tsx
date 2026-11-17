import { useLocation } from "@tanstack/react-router";
import { FoundationColors } from "./FoundationColors";
import { FoundationComposition } from "./FoundationComposition";
import { FoundationIconography } from "./FoundationIconography";
import { FoundationInteraction } from "./FoundationInteraction";
import { FoundationsOverview } from "./FoundationsOverview";
import { FoundationTypography } from "./FoundationTypography";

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
