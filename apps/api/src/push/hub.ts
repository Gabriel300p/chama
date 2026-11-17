import { randomBytes } from "node:crypto";
import { type Contact, ContactServiceError, Participants } from "@chama/domain";
import type { ContactStore } from "@chama/mock";
import type {
	PushDevice,
	PushSubscriptionData,
} from "@chama/transport/push-protocol";
import type { PushDelivery, PushPayload } from "./delivery";

const fail = (
	message: string,
	code: "validation" | "capacity" | "session_expired" = "validation",
) => {
	throw new ContactServiceError(message, undefined, code);
};
type Invitation = {
	courierId: string;
	participant: string;
	sessionId: string;
	expiresAt: number;
};
type Device = PushDevice & {
	subscription?: PushSubscriptionData;
	sentAt: number[];
};
type Attempt = { device: Device; count: number; nextAt: number };
type Job = {
	contactId: string;
	sessionId: string;
	payload: PushPayload;
	attempts: Attempt[];
};

export class PushHub {
	private invitations = new Map<string, Invitation>();
	private devices = new Map<string, Device>();
	private tracked = new Map<string, boolean>();
	private jobs: Job[] = [];
	private pumping = false;
	private sessionId: string;
	constructor(
		private readonly store: ContactStore,
		private readonly delivery?: PushDelivery,
		private readonly now = Date.now,
	) {
		this.sessionId = store.sessionId;
	}
	configuration() {
		return {
			enabled: !!this.delivery,
			publicKey: this.delivery?.publicKey ?? null,
			sessionId: this.store.sessionId,
		};
	}
	private synchronize() {
		if (this.store.sessionId !== this.sessionId) {
			this.invitations.clear();
			this.devices.clear();
			this.tracked.clear();
			this.jobs = [];
			this.sessionId = this.store.sessionId;
		}
		for (const [key, invite] of this.invitations)
			if (invite.expiresAt <= this.now()) this.invitations.delete(key);
		for (const [key, device] of this.devices)
			if (device.expiresAt <= this.now()) this.devices.delete(key);
	}
	invite(storeId: string, sessionId: string) {
		this.synchronize();
		this.store.assertSession(sessionId);
		if (!this.delivery)
			return fail("Os avisos no celular ainda não estão configurados.");
		const pair = Participants.find((item) => item.id === storeId);
		if (!pair) return fail("Loja não encontrada.");
		// One outstanding invitation per participant bounds memory and supersedes old QR codes.
		for (const [key, invite] of this.invitations)
			if (invite.participant === pair.id) this.invitations.delete(key);
		const token = randomBytes(24).toString("hex");
		const invite = {
			courierId: pair.courierId,
			participant: pair.id,
			sessionId,
			expiresAt: this.now() + 10 * 60000,
		};
		this.invitations.set(token, invite);
		return { token, ...invite };
	}
	redeem(token: string): PushDevice {
		this.synchronize();
		const invite = this.invitations.get(token);
		if (!invite)
			return fail(
				"Este convite expirou ou já foi usado. Gere outro na Loja.",
				"session_expired",
			);
		if (this.devices.size >= 100)
			return fail(
				"Limite de aparelhos atingido nesta demonstração.",
				"capacity",
			);
		this.invitations.delete(token);
		const device = {
			...invite,
			token: randomBytes(24).toString("hex"),
			expiresAt: this.now() + 2 * 60 * 60000,
			sentAt: [],
		};
		this.devices.set(device.token, device);
		const { sentAt: _, ...result } = device;
		return result;
	}
	device(token: string) {
		this.synchronize();
		const device = this.devices.get(token);
		if (!device)
			return fail(
				"O vínculo deste aparelho expirou. Peça um novo convite na Loja.",
				"session_expired",
			);
		return device;
	}
	status(token: string) {
		const {
			subscription,
			sentAt: _,
			token: _token,
			...device
		} = this.device(token);
		return { ...device, subscribed: !!subscription };
	}
	subscribe(token: string, subscription: PushSubscriptionData) {
		const device = this.device(token);
		// A browser endpoint belongs to one recipient, even when a new invitation changes that recipient.
		for (const other of this.devices.values())
			if (other.subscription?.endpoint === subscription.endpoint)
				delete other.subscription;
		device.subscription = subscription;
		return this.status(token);
	}
	unsubscribe(token: string) {
		const device = this.device(token);
		delete device.subscription;
		return this.status(token);
	}
	target(sessionId: string | null, contactId: string | null) {
		if (sessionId !== this.store.sessionId)
			return { valid: false, reason: "expired" };
		const contact = this.store.list().find((item) => item.id === contactId);
		return contact
			? { valid: true, reason: contact.status, contactId: contact.id }
			: { valid: false, reason: "missing" };
	}
	created(contact: Contact) {
		this.synchronize();
		if (!this.delivery || this.tracked.has(contact.id)) return;
		this.tracked.set(contact.id, false);
		this.enqueue(contact, "arrival");
		void this.pump();
	}
	private enqueue(contact: Contact, kind: "arrival" | "overdue") {
		const pair = Participants.find(
			(item) =>
				item.id === contact.storeId && item.courierId === contact.courierId,
		);
		if (!pair) return;
		const attempts = [...this.devices.values()]
			.filter(
				(device) =>
					device.courierId === contact.courierId && device.subscription,
			)
			.map((device) => ({ device, count: 0, nextAt: this.now() }));
		if (!attempts.length) return;
		this.jobs.push({
			contactId: contact.id,
			sessionId: this.store.sessionId,
			attempts,
			payload: {
				title:
					kind === "arrival"
						? `${contact.store} solicita retorno`
						: `${contact.store} aguarda seu retorno`,
				body: `Pedido ${contact.reference}${kind === "overdue" ? " · O tempo de espera atingiu o limite." : " · Toque para ver a solicitação."}`,
				contactId: contact.id,
				participant: pair.id,
				sessionId: this.store.sessionId,
				tag: `chama-${this.store.sessionId}-${contact.id}`,
				expiresAt: this.now() + 120000,
			},
		});
	}
	async sweep() {
		this.synchronize();
		const threshold = this.store.settings.read().attentionMinutes * 60000;
		for (const contact of this.store.list()) {
			if (
				contact.status !== "pending" ||
				!this.tracked.has(contact.id) ||
				this.tracked.get(contact.id)
			)
				continue;
			if (this.now() - Date.parse(contact.createdAt) >= threshold) {
				this.tracked.set(contact.id, true);
				this.enqueue(contact, "overdue");
			}
		}
		await this.pump();
	}
	private async pump() {
		if (this.pumping || !this.delivery) return;
		this.pumping = true;
		try {
			for (const job of [...this.jobs]) {
				const contact = this.store
					.list()
					.find((item) => item.id === job.contactId);
				if (
					job.sessionId !== this.store.sessionId ||
					contact?.status !== "pending" ||
					job.payload.expiresAt <= this.now()
				) {
					job.attempts = [];
					continue;
				}
				for (const attempt of [...job.attempts]) {
					const { device } = attempt;
					// Recheck after every await: a reset, unsubscribe or confirmation may have occurred meanwhile.
					if (
						job.sessionId !== this.store.sessionId ||
						job.payload.expiresAt <= this.now() ||
						this.store.list().find((item) => item.id === job.contactId)
							?.status !== "pending" ||
						!this.devices.has(device.token) ||
						device.expiresAt <= this.now() ||
						!device.subscription
					) {
						job.attempts = job.attempts.filter((item) => item !== attempt);
						continue;
					}
					if (attempt.nextAt > this.now()) continue;
					device.sentAt = device.sentAt.filter((at) => at > this.now() - 60000);
					if (device.sentAt.length >= 12) {
						attempt.nextAt = this.now() + 5000;
						continue;
					}
					device.sentAt.push(this.now());
					attempt.count += 1;
					try {
						await this.delivery.send(device.subscription, {
							...job.payload,
							expiresAt: Math.min(job.payload.expiresAt, device.expiresAt),
						});
						job.attempts = job.attempts.filter((item) => item !== attempt);
					} catch (error) {
						const status =
							error && typeof error === "object" && "statusCode" in error
								? Number(error.statusCode)
								: 0;
						if (status === 404 || status === 410) delete device.subscription;
						if (
							attempt.count >= 3 ||
							(status >= 400 && status < 500 && status !== 429)
						)
							job.attempts = job.attempts.filter((item) => item !== attempt);
						else
							attempt.nextAt =
								this.now() + (attempt.count === 1 ? 5000 : 30000);
						console.warn(
							`Push Chama: tentativa ${attempt.count} sem confirmação do serviço (${status || "rede"}).`,
						);
					}
				}
			}
			this.jobs = this.jobs.filter((job) => job.attempts.length);
		} finally {
			this.pumping = false;
		}
	}
	close() {
		this.invitations.clear();
		this.devices.clear();
		this.jobs = [];
		this.tracked.clear();
	}
}
