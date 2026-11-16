import type { AdminOperationService } from "@chama/domain";
import { createContext, useContext } from "react";

const AdminOperationContext = createContext<{
	service: AdminOperationService;
	id: string;
} | null>(null);
function useAdminOperationRuntime() {
	const runtime = useContext(AdminOperationContext);
	if (!runtime) throw new Error("AdminOperationProvider ausente");
	return runtime;
}
export { AdminOperationContext, useAdminOperationRuntime };
