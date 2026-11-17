import {
	type ConfirmReturnInput,
	type Contact,
	ContactServiceError,
	type FinalizeContactInput,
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
/** Explicit reconciliation after an uncertain write, without replaying that write. */
function useRefreshContacts() {
	const { service, id } = useContactRuntime();
	const client = useQueryClient();
	return async () => {
		await client.cancelQueries({ queryKey: contactKeys.all(id) });
		const contacts = await service.list();
		for (const query of client
			.getQueryCache()
			.findAll({ queryKey: contactKeys.all(id) })) {
			const storeId = query.queryKey[3];
			client.setQueryData<Contact[]>(query.queryKey, (current) =>
				contacts
					.filter((contact) => storeId === "all" || contact.storeId === storeId)
					.map((contact) => {
						const known = current?.find((row) => row.id === contact.id);
						return known?.operationSessionId === contact.operationSessionId &&
							known.version > contact.version
							? known
							: contact;
					}),
			);
		}
		return contacts;
	};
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
function useContactChange(
	kind: "confirmReturn" | "finalize" | "dismiss" | "reopen",
) {
	const { service, id } = useContactRuntime();
	const client = useQueryClient();
	return useMutation({
		mutationFn: (input: {
			id: string;
			data: ConfirmReturnInput | FinalizeContactInput;
		}) => {
			if (kind === "confirmReturn" && "courierId" in input.data)
				return service.confirmReturn(input.id, input.data);
			if (kind !== "confirmReturn" && "storeId" in input.data)
				return service[kind](input.id, input.data);
			return Promise.reject(
				new ContactServiceError(
					"Confira o participante.",
					undefined,
					"validation",
				),
			);
		},
		onSuccess: async ({ contact }) => {
			await client.cancelQueries({ queryKey: contactKeys.all(id) });
			for (const key of [
				contactKeys.list(id),
				contactKeys.list(id, contact.storeId),
			]) {
				client.setQueryData<Contact[]>(key, (current) =>
					current?.map((row) =>
						row.id === contact.id &&
						row.operationSessionId === contact.operationSessionId &&
						row.version <= contact.version
							? contact
							: row,
					),
				);
			}
			void client.invalidateQueries({ queryKey: contactKeys.all(id) });
		},
		onError: () => {
			void client.invalidateQueries({ queryKey: contactKeys.all(id) });
		},
	});
}
function useConfirmReturn() {
	return useContactChange("confirmReturn");
}
function useFinalizeContact() {
	return useContactChange("finalize");
}
function useDismissContact() {
	return useContactChange("dismiss");
}
function useReopenContact() {
	return useContactChange("reopen");
}
export {
	useRefreshContacts,
	useContacts,
	useCreateContact,
	useConfirmReturn,
	useFinalizeContact,
	useDismissContact,
	useReopenContact,
};
