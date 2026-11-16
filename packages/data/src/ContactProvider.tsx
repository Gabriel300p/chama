import type { ContactConnectionStatus, ContactService } from "@chama/domain";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { type ReactNode, useEffect, useState } from "react";
import { ContactContext } from "./context";
import { contactKeys } from "./query-keys";

function ContactProvider({
	service,
	children,
}: {
	service: ContactService;
	children: ReactNode;
}) {
	const [client] = useState(
		() =>
			new QueryClient({
				defaultOptions: {
					queries: { retry: false, networkMode: "always" },
					mutations: { retry: false, networkMode: "always" },
				},
			}),
	);
	const [runtime] = useState(() => ({ service, id: crypto.randomUUID() }));
	const [connection, setConnection] = useState<ContactConnectionStatus>(
		service.subscribe ? "connecting" : "connected",
	);
	useEffect(
		() =>
			runtime.service.subscribe?.((event) => {
				if (event.type === "connection") setConnection(event.status);
				else if (!event.resources || event.resources.includes("contacts")) {
					const queryKey = contactKeys.all(runtime.id);
					void client
						.cancelQueries({ queryKey })
						.then(() => client.invalidateQueries({ queryKey }));
				}
			}),
		[runtime, client],
	);
	return (
		<ContactContext.Provider value={{ ...runtime, connection }}>
			<QueryClientProvider client={client}>{children}</QueryClientProvider>
		</ContactContext.Provider>
	);
}
export { ContactProvider };
