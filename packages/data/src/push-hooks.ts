import type { PushService, PushSubscriptionData } from "@chama/domain";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function usePushConfiguration(service: PushService) {
	return useQuery({
		queryKey: ["push", "configuration"],
		queryFn: () => service.configuration(),
		refetchInterval: 30000,
	});
}
export function usePushInvitation(service: PushService) {
	return useMutation({
		mutationFn: async (storeId: string) => {
			const configuration = await service.configuration();
			return service.invitation(storeId, configuration.sessionId);
		},
	});
}
export function usePushDevice(service: PushService, token: string | undefined) {
	return useQuery({
		queryKey: ["push", "device", token],
		queryFn: () => service.device(token ?? ""),
		enabled: !!token,
		retry: false,
		refetchInterval: 15000,
	});
}
export function usePushSubscription(service: PushService) {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			token,
			subscription,
		}: {
			token: string;
			subscription?: PushSubscriptionData;
		}) =>
			subscription
				? service.subscribe(token, subscription)
				: service.unsubscribe(token),
		onSuccess: (status, { token }) =>
			client.setQueryData(["push", "device", token], status),
	});
}
export function usePushTarget(
	service: PushService,
	sessionId: string | null,
	contactId: string | null,
) {
	return useQuery({
		queryKey: ["push", "target", sessionId, contactId],
		queryFn: () => service.target(sessionId ?? "", contactId ?? ""),
		enabled: !!sessionId && !!contactId,
		retry: false,
	});
}
