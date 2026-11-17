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
	const [generation, setGeneration] = useState(0);
	const [connection, setConnection] = useState<ContactConnectionStatus>(
		service.subscribe ? "connecting" : "connected",
	);
	useEffect(() => {
		let alive = true;
		let queued = false;
		let changedOperation = false;
		const stop = runtime.service.subscribe?.((event) => {
			if (event.type === "connection") {
				setConnection(event.status);
				return;
			}
			if (event.resources && !event.resources.includes("contacts")) return;
			if (event.operationChanged) setGeneration((value) => value + 1);
			changedOperation ||= event.operationChanged === true;
			if (queued) return;
			queued = true;
			queueMicrotask(async () => {
				const queryKey = contactKeys.all(runtime.id);
				await client.cancelQueries({ queryKey });
				if (alive) {
					if (changedOperation) {
						void client.resetQueries({ queryKey });
						void client.resetQueries({ queryKey: ["push", "target"] });
					} else void client.invalidateQueries({ queryKey });
					void client.invalidateQueries({ queryKey: ["push"] });
				}
				changedOperation = false;
				queued = false;
			});
		});
		return () => {
			alive = false;
			stop?.();
		};
	}, [runtime, client]);

	return (
		<ContactContext.Provider value={{ ...runtime, connection, generation }}>
			<QueryClientProvider client={client}>{children}</QueryClientProvider>
		</ContactContext.Provider>
	);
}
export { ContactProvider };
