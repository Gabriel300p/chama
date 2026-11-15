import type { RequestData } from "@chama/domain";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useDemoService } from "./context";

const CONTACTS_KEY = ["contacts"] as const;
function useContacts() {
	const service = useDemoService();
	return useQuery({
		queryKey: CONTACTS_KEY,
		queryFn: () => service.list(),
		refetchInterval: 15000,
	});
}
function useCreateContact() {
	const service = useDemoService();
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
		onSuccess: () => client.invalidateQueries({ queryKey: CONTACTS_KEY }),
	});
}
function useConfirmContact() {
	const service = useDemoService();
	const client = useQueryClient();
	return useMutation({
		mutationFn: (input: { id: string; courierId: string }) =>
			service.confirm(input.id, input.courierId),
		onSuccess: () => client.invalidateQueries({ queryKey: CONTACTS_KEY }),
	});
}
function useIncomingContact() {
	const service = useDemoService();
	const client = useQueryClient();
	return useMutation({
		mutationFn: (storeId: string) => service.addIncoming(storeId),
		onSuccess: () => client.invalidateQueries({ queryKey: CONTACTS_KEY }),
	});
}
export { useContacts, useCreateContact, useConfirmContact, useIncomingContact };
