import type { RequestInput } from "@chama/domain";
import { createContext, useContext } from "react";

interface RequesterSession {
	drafts: Record<string, RequestInput>;
	saveDraft: (storeId: string, draft: RequestInput) => void;
}
const SessionContext = createContext<RequesterSession | null>(null);
function useRequesterSession() {
	const session = useContext(SessionContext);
	if (!session) throw new Error("RequesterSessionProvider ausente");
	return session;
}
export { SessionContext, useRequesterSession };
