import type { AdminOperationSettings, AvailabilityChange } from "@chama/domain";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAdminOperationRuntime } from "./admin-operation-context";

const operationKey = (id: string) => ["admin-operation", id] as const;
function useAdminOperationSettings() {
	const { service, id } = useAdminOperationRuntime();
	return useQuery({
		queryKey: operationKey(id),
		queryFn: ({ signal }) => service.read(signal),
		staleTime: Infinity,
	});
}
function useSetAvailability() {
	const { service, id } = useAdminOperationRuntime();
	const client = useQueryClient();
	return useMutation({
		mutationFn: (change: AvailabilityChange) => service.setAvailability(change),
		onSuccess: (store) =>
			client.setQueryData<AdminOperationSettings>(
				operationKey(id),
				(current) =>
					current
						? {
								...current,
								stores: current.stores.map((item) =>
									item.storeId === store.storeId ? store : item,
								),
							}
						: current,
			),
	});
}
function useSetAttentionMinutes() {
	const { service, id } = useAdminOperationRuntime();
	const client = useQueryClient();
	return useMutation({
		mutationFn: (minutes: number) => service.setAttentionMinutes(minutes),
		onSuccess: (attentionMinutes) =>
			client.setQueryData<AdminOperationSettings>(
				operationKey(id),
				(current) => (current ? { ...current, attentionMinutes } : current),
			),
	});
}
export {
	useAdminOperationSettings,
	useSetAvailability,
	useSetAttentionMinutes,
};
