import type { ResetMode } from "@chama/domain";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAdminOperationRuntime } from "./admin-operation-context";
import { useContactRuntime } from "./context";
import { contactKeys } from "./query-keys";

function useResetPlatform() {
	const { service, id } = useContactRuntime();
	const operation = useAdminOperationRuntime();
	const client = useQueryClient();
	const contactsKey = contactKeys.all(id);
	const operationKey = ["admin-operation", operation.id];
	const mutation = useMutation({
		mutationKey: ["reset-platform", id],
		retry: false,
		networkMode: "always",
		onMutate: () =>
			Promise.all([
				client.cancelQueries({ queryKey: contactsKey }),
				client.cancelQueries({ queryKey: operationKey }),
			]),
		mutationFn: async (mode: ResetMode) => {
			if (!service.reset)
				throw new Error("O reinício não está disponível neste ambiente.");
			await service.reset(mode);
		},
		// Refetch even after a lost response: the server may have completed the reset.
		onSettled: () =>
			Promise.all([
				client.invalidateQueries({ queryKey: contactsKey }),
				client.invalidateQueries({ queryKey: operationKey }),
			]),
	});
	return { ...mutation, supported: typeof service.reset === "function" };
}
export { useResetPlatform };
