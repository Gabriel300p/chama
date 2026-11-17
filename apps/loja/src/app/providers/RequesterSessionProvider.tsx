import type { RequestInput } from "@chama/domain";
import { type ReactNode, useState } from "react";
import { SessionContext } from "../../features/requests/index";

function RequesterSessionProvider({ children }: { children: ReactNode }) {
	const [drafts, setDrafts] = useState<Record<string, RequestInput>>({});
	const saveDraft = (storeId: string, draft: RequestInput) =>
		setDrafts((previous) => ({ ...previous, [storeId]: draft }));
	return (
		<SessionContext.Provider value={{ drafts, saveDraft }}>
			{children}
		</SessionContext.Provider>
	);
}
export { RequesterSessionProvider };
