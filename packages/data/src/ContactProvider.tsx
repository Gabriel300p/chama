import type { ContactService } from "@chama/domain";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { type ReactNode, useState } from "react";
import { ContactContext } from "./context";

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
					queries: { retry: false },
					mutations: { retry: false },
				},
			}),
	);
	const [runtime] = useState(() => ({ service, id: crypto.randomUUID() }));
	return (
		<ContactContext.Provider value={runtime}>
			<QueryClientProvider client={client}>{children}</QueryClientProvider>
		</ContactContext.Provider>
	);
}
export { ContactProvider };
