import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./components/App";
import { ScenarioControls } from "./components/ScenarioControls";
import type { Role } from "./domain/contracts";
import "./styles.css";

function mountApp(role: Role | "controls") {
	const container = document.getElementById("root");
	if (!container) throw new Error("Contêiner da prévia não encontrado.");
	// Cada documento/entrada constrói seu próprio cliente; nenhum cache é global entre apps.
	const queryClient = new QueryClient({
		defaultOptions: {
			queries: { retry: false, staleTime: 0 },
			mutations: { retry: false },
		},
	});
	createRoot(container).render(
		<StrictMode>
			<QueryClientProvider client={queryClient}>
				{role === "controls" ? <ScenarioControls /> : <App role={role} />}
			</QueryClientProvider>
		</StrictMode>,
	);
}
export { mountApp };
