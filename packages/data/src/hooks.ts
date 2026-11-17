import type { Contact, RequestData } from "@chama/domain";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useContactRuntime } from "./context";
import { contactKeys } from "./query-keys";

function useContacts(storeId?: string) {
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
		refetchInterval: 15000,
		refetchOnWindowFocus: "always",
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
	});
}
export { useContacts, useCreateContact, useConfirmContact };
