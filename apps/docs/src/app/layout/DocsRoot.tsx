import { Outlet, useLocation } from "@tanstack/react-router";
import { Shell } from "../../Shell/Shell";

function DocsRoot() {
	const path = useLocation({ select: (location) => location.pathname });
	return path.startsWith("/examples/") ? <Outlet /> : <Shell />;
}

export { DocsRoot };
