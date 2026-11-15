import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { type ReactNode, useState } from "react";
import { DemoContext } from "./context";
import { type DemoScenario, LocalContactService } from "./service";

function DemoProvider({
	children,
	scenario = "normal",
}: {
	children: ReactNode;
	scenario?: DemoScenario;
}) {
	const [client] = useState(
		() =>
			new QueryClient({
				defaultOptions: {
					queries: { retry: false },
					mutations: { retry: false },
				},
			}),
	);
	const [service] = useState(() => new LocalContactService(scenario));
	return (
		<DemoContext.Provider value={service}>
			<QueryClientProvider client={client}>{children}</QueryClientProvider>
		</DemoContext.Provider>
	);
}
export { DemoProvider };
