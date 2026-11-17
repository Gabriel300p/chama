import {
	ContactServiceError,
	type PushService,
	type PushSubscriptionData,
	pushConfigurationSchema,
	pushDeviceSchema,
	pushDeviceStatusSchema,
	pushInvitationSchema,
	pushTargetSchema,
} from "@chama/domain";
import { errorSchema } from "./protocol";

export class HttpPushService implements PushService {
	constructor(private readonly baseUrl = "/api/push") {}
	private async request(
		path: string,
		input?: unknown,
		token?: string,
	): Promise<unknown> {
		let response: Response;
		try {
			response = await fetch(`${this.baseUrl}${path}`, {
				method: input === undefined ? "GET" : "POST",
				cache: "no-store",
				signal: AbortSignal.timeout(10000),
				headers: {
					...(input !== undefined
						? { "Content-Type": "application/json" }
						: {}),
					...(token ? { Authorization: `Bearer ${token}` } : {}),
				},
				body: input === undefined ? undefined : JSON.stringify(input),
			});
		} catch {
			throw new Error(
				"Sem conexão. Tente novamente para configurar os avisos.",
			);
		}
		const payload: unknown = await response.json();
		if (!response.ok) {
			const error = errorSchema.safeParse(payload);
			if (error.success)
				throw new ContactServiceError(
					error.data.message,
					undefined,
					error.data.code,
				);
			throw new Error(
				"Não foi possível configurar os avisos. Tente novamente.",
			);
		}
		return payload;
	}
	async configuration() {
		return pushConfigurationSchema.parse(await this.request("/configuration"));
	}
	async invitation(storeId: string, sessionId: string) {
		return pushInvitationSchema.parse(
			await this.request("/invitations", { storeId, sessionId }),
		);
	}
	async redeem(token: string) {
		return pushDeviceSchema.parse(await this.request("/redeem", { token }));
	}
	async device(token: string) {
		return pushDeviceStatusSchema.parse(
			await this.request("/device", undefined, token),
		);
	}
	async subscribe(token: string, subscription: PushSubscriptionData) {
		return pushDeviceStatusSchema.parse(
			await this.request("/subscribe", { subscription }, token),
		);
	}
	async unsubscribe(token: string) {
		return pushDeviceStatusSchema.parse(
			await this.request("/unsubscribe", {}, token),
		);
	}
	async target(sessionId: string, contactId: string) {
		return pushTargetSchema.parse(
			await this.request(
				`/target?sessionId=${encodeURIComponent(sessionId)}&contactId=${encodeURIComponent(contactId)}`,
			),
		);
	}
}
