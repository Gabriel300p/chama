import {
	type Contact,
	ContactServiceError,
	type RequestData,
} from "@chama/domain";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useContactRuntime } from "./context";
import { contactKeys } from "./query-keys";

function useContacts(
	storeId?: string,
	{ recovery = false }: { recovery?: boolean } = {},
) {
	const { service, id } = useContactRuntime();
	return useQuery({
		queryKey: contactKeys.list(id, storeId),
		queryFn: async ({ signal }) => {
			const contacts = await service.list(signal);
			return storeId
				? contacts.filter((contact) => contact.storeId === storeId)
				: contacts;
		},
		staleTime: 30000,
		// SSE is immediate; visible-tab reads recover missed events or failed refreshes.
		refetchInterval: (query) =>
			!recovery || query.state.status === "error"
				? 15000
				: service.subscribe
					? false
					: 15000,
		refetchOnWindowFocus: recovery ? !service.subscribe : "always",
		refetchOnReconnect: !(recovery && service.subscribe),
		networkMode: recovery ? "online" : "always",
		retry: recovery
			? (failures, error) =>
					failures < 2 &&
					error instanceof ContactServiceError &&
					["unavailable", "session_changed"].includes(error.code)
			: false,
		retryDelay: (attempt) => (attempt === 0 ? 1000 : 3000),
	});
}
function useCreateContact() {
	const { service, id } = useContactRuntime();
	const client = useQueryClient();
	return useMutation({
		mutationFn: (input: {
			storeId: string;
			data: RequestData;
			operationId: string;
			allowDuplicate?: boolean;
		}) =>
			service.create(
				input.storeId,
				input.data,
				input.operationId,
				input.allowDuplicate,
			),
		onSuccess: (contact) => {
			// Preserve the server's accepted receipt even if the refresh fails.
			for (const key of [
				contactKeys.list(id),
				contactKeys.list(id, contact.storeId),
			]) {
				client.setQueryData<Contact[]>(key, (current) =>
					current
						? [contact, ...current.filter((row) => row.id !== contact.id)]
						: undefined,
				);
			}
			return client.invalidateQueries({ queryKey: contactKeys.all(id) });
		},
	});
}
function useConfirmContact() {
	const { service, id } = useContactRuntime();
	const client = useQueryClient();
	return useMutation({
		mutationFn: (input: { id: string; courierId: string }) =>
			service.confirm(input.id, input.courierId),
		onSuccess: () =>
			client.invalidateQueries({ queryKey: contactKeys.all(id) }),
		onError: () => client.invalidateQueries({ queryKey: contactKeys.all(id) }),
	});
}
export { useContacts, useCreateContact, useConfirmContact };
