import { z } from "zod";

export const inviteInput = z.object({
	sessionId: z.uuid(),
	storeId: z.string().min(1),
});
export const redeemInput = z.object({
	token: z.string().regex(/^[a-f0-9]{48}$/),
});
export const subscriptionSchema = z.object({
	endpoint: z
		.url()
		.max(2048)
		.refine((value) => {
			const url = new URL(value);
			return (
				url.protocol === "https:" &&
				!url.username &&
				!url.password &&
				(!url.port || url.port === "443") &&
				[
					"fcm.googleapis.com",
					"updates.push.services.mozilla.com",
					"push.services.mozilla.com",
					"web.push.apple.com",
					"wns.windows.com",
				].some(
					(host) => url.hostname === host || url.hostname.endsWith(`.${host}`),
				)
			);
		}, "Serviço de push não reconhecido."),
	keys: z.object({
		p256dh: z.string().regex(/^[A-Za-z0-9_-]{87}$/),
		auth: z.string().regex(/^[A-Za-z0-9_-]{22}$/),
	}),
});
export const subscribeInput = z.object({ subscription: subscriptionSchema });
export const pushConfigurationSchema = z.object({
	enabled: z.boolean(),
	publicKey: z.string().nullable(),
	sessionId: z.uuid(),
});
export const pushInvitationSchema = z.object({
	token: z.string(),
	expiresAt: z.number(),
	courierId: z.string(),
	participant: z.string(),
});
export const pushDeviceSchema = z.object({
	token: z.string(),
	expiresAt: z.number(),
	courierId: z.string(),
	participant: z.string(),
	sessionId: z.uuid(),
});
export const pushDeviceStatusSchema = pushDeviceSchema
	.omit({ token: true })
	.extend({ subscribed: z.boolean() });
export const pushTargetSchema = z.object({
	valid: z.boolean(),
	reason: z.enum([
		"pending",
		"attended",
		"dismissed",
		"awaiting_store",
		"closed",
		"expired",
		"missing",
	]),
	contactId: z.string().optional(),
});
export type PushSubscriptionData = z.infer<typeof subscriptionSchema>;
export type PushDevice = z.infer<typeof pushDeviceSchema>;

export interface PushService {
	configuration(): Promise<z.infer<typeof pushConfigurationSchema>>;
	invitation(
		storeId: string,
		sessionId: string,
	): Promise<z.infer<typeof pushInvitationSchema>>;
	redeem(token: string): Promise<PushDevice>;
	device(token: string): Promise<z.infer<typeof pushDeviceStatusSchema>>;
	subscribe(
		token: string,
		subscription: PushSubscriptionData,
	): Promise<z.infer<typeof pushDeviceStatusSchema>>;
	unsubscribe(token: string): Promise<z.infer<typeof pushDeviceStatusSchema>>;
	target(
		sessionId: string,
		contactId: string,
	): Promise<z.infer<typeof pushTargetSchema>>;
}
