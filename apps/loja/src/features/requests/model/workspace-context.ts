import { createContext, useContext } from "react";
import type { useRequesterController } from "../hooks/useRequesterController";

type RequesterWorkspace = ReturnType<typeof useRequesterController>;
const WorkspaceContext = createContext<RequesterWorkspace | null>(null);
function useRequesterWorkspace() {
	const workspace = useContext(WorkspaceContext);
	if (!workspace) throw new Error("RequesterLayout ausente");
	return workspace;
}
export { WorkspaceContext, useRequesterWorkspace };
