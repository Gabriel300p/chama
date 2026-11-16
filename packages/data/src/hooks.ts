import { ContactServiceError, type RequestData } from "@chama/domain";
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
			const contacts = await service.list({ signal });
			return storeId
				? contacts.filter((contact) => contact.storeId === storeId)
				: contacts;
		},
		refetchInterval: (query) =>
			recovery && query.state.status === "error"
				? 15000
				: service.subscribe
					? false
					: 15000,
		refetchOnWindowFocus: !(recovery && service.subscribe),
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
		onSuccess: () =>
			client.invalidateQueries({ queryKey: contactKeys.all(id) }),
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
