import type { AdminOperationService } from "@chama/domain";
import { type ReactNode, useState } from "react";
import { AdminOperationContext } from "./admin-operation-context";

function AdminOperationProvider({
	service,
	children,
}: {
	service: AdminOperationService;
	children: ReactNode;
}) {
	const [runtime] = useState(() => ({ service, id: crypto.randomUUID() }));
	return (
		<AdminOperationContext.Provider value={runtime}>
			{children}
		</AdminOperationContext.Provider>
	);
}
export { AdminOperationProvider };
