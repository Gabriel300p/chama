import { useQuery } from "@tanstack/react-query";
import type { Role } from "../domain/contracts";
import { QUERY_KEYS } from "../domain/contracts";
import { makePrototypeService, unwrap } from "../services/PrototypeService";

function useContacts(role: Role, participant: string, sessionId: string) {
	return useQuery({
		queryKey: [QUERY_KEYS.CONTACTS, sessionId, role, participant],
		queryFn: async () => {
			const data = unwrap(
				await makePrototypeService().contacts(role, participant),
			);
			if (data.sessionId !== sessionId) return { ...data, contacts: [] };
			return data;
		},
		refetchInterval: 1000,
		refetchOnWindowFocus: "always",
		refetchOnReconnect: "always",
		retry: false,
	});
}
export { useContacts };
