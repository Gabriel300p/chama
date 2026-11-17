import type { AdminOperationService } from "@chama/domain";
import { useQueryClient } from "@tanstack/react-query";
import { type ReactNode, useEffect, useState } from "react";
import { AdminOperationContext } from "./admin-operation-context";

function AdminOperationProvider({
	service,
	children,
}: {
	service: AdminOperationService;
	children: ReactNode;
}) {
	const client = useQueryClient();
	const [runtime] = useState(() => ({ service, id: crypto.randomUUID() }));
	useEffect(
		() =>
			runtime.service.subscribe?.((event) => {
				if (
					event.type === "changed" &&
					(!event.resources || event.resources.includes("settings"))
				)
					void client.invalidateQueries({
						queryKey: ["admin-operation", runtime.id],
					});
			}),
		[runtime, client],
	);
	return (
		<AdminOperationContext.Provider value={runtime}>
			{children}
		</AdminOperationContext.Provider>
	);
}
export { AdminOperationProvider };
