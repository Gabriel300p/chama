import { contactKeys, useContactRuntime } from "@chama/data";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDemoService } from "./context";

function useIncomingContact() {
	const service = useDemoService();
	const { id } = useContactRuntime();
	const client = useQueryClient();
	return useMutation({
		mutationFn: (storeId: string) => service.addIncoming(storeId),
		onSuccess: () =>
			client.invalidateQueries({ queryKey: contactKeys.all(id) }),
	});
}

export { useConfirmContact, useContacts, useCreateContact } from "@chama/data";
export { useIncomingContact };
