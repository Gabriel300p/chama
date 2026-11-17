import type { PushSubscriptionData } from "@chama/transport/push-protocol";
import * as webpush from "web-push";

export interface PushPayload {
	title: string;
	body: string;
	contactId: string;
	participant: string;
	sessionId: string;
	tag: string;
	expiresAt: number;
}
export interface PushDelivery {
	publicKey: string;
	send(
		subscription: PushSubscriptionData,
		payload: PushPayload,
	): Promise<unknown>;
}
export function configuredDelivery(): PushDelivery | undefined {
	const publicKey = process.env.CHAMA_VAPID_PUBLIC_KEY;
	const privateKey = process.env.CHAMA_VAPID_PRIVATE_KEY;
	const subject = process.env.CHAMA_VAPID_SUBJECT;
	if (!publicKey && !privateKey && !subject) return undefined;
	if (!publicKey || !privateKey || !subject)
		throw new Error("Configure todas as variáveis CHAMA_VAPID.");
	// Validate configuration at startup; never expose the private key or endpoints in logs.
	webpush.setVapidDetails(subject, publicKey, privateKey);
	return {
		publicKey,
		send: (subscription, payload) =>
			webpush.sendNotification(subscription, JSON.stringify(payload), {
				vapidDetails: { subject, publicKey, privateKey },
				TTL: Math.max(
					0,
					Math.min(120, Math.floor((payload.expiresAt - Date.now()) / 1000)),
				),
				urgency: "high",
				timeout: 10000,
			}),
	};
}
