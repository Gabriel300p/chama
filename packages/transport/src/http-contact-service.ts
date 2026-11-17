import {
	type AdminOperationService,
	type AvailabilityChange,
	type ConfirmReturnInput,
	type ContactService,
	ContactServiceError,
	type ContactServiceEvent,
	type FinalizeContactInput,
	type ReopenContactInput,
	type RequestData,
} from "@chama/domain";
import { ContactHttpClient } from "./contact-http-client";
import {
	lifecycleResultSchema,
	resultSchema,
	sessionSchema,
	settingsResultSchema,
	snapshotSchema,
} from "./protocol";
import { ServerClock } from "./server-clock";

class HttpContactService implements ContactService, AdminOperationService {
	private readonly http: ContactHttpClient;
	private readonly clock = new ServerClock();
	private revisions = { contacts: -1, settings: -1 };
	private pendingReads = new Set<Promise<unknown>>();
	private sessionId: string | undefined;
	private visitorReady: Promise<void> | undefined;
	private expired = false;
	private retryTimer: ReturnType<typeof setTimeout> | undefined;
	private retryDelay = 1000;
	private channel: BroadcastChannel | undefined;
	private epoch = 0;
	private stream: EventSource | undefined;
	private streamConnected = false;
	private online = () => {
		this.emit({ type: "changed" });
		if (!this.expired && this.listeners.size) {
			if (this.stream?.readyState === 2) {
				this.stream.close();
				this.stream = undefined;
				this.streamConnected = false;
			}
			this.startStream();
		}
	};
	private backgrounded = false;
	private resume = () => {
		if (this.backgrounded) {
			this.backgrounded = false;
			this.stream?.close();
			this.stream = undefined;
			this.streamConnected = false;
			if (this.retryTimer) clearTimeout(this.retryTimer);
			this.retryTimer = undefined;
		}
		this.online();
	};
	private visible = () => {
		if (document.visibilityState === "hidden") this.backgrounded = true;
		else this.resume();
	};
	private pageHide = () => {
		this.backgrounded = true;
	};
	private pageShow = (event: PageTransitionEvent) => {
		if (event.persisted) {
			this.backgrounded = true;
			this.resume();
		}
	};
	private offline = () =>
		this.emit({ type: "connection", status: "reconnecting" });
	private listeners = new Set<(event: ContactServiceEvent) => void>();
	constructor(
		private readonly baseUrl = "/api",
		private readonly visitorSession = false,
	) {
		this.http = new ContactHttpClient(baseUrl, {
			emit: (event) => this.emit(event),
			expire: () => this.markExpired(),
			observeDate: (date) => this.clock.observe(date),
		});
	}
	now() {
		return this.clock.now();
	}

	private emit(event: ContactServiceEvent) {
		for (const listener of this.listeners) listener(event);
	}
	private observe(sessionId: string) {
		const changed = !!this.sessionId && this.sessionId !== sessionId;
		if (changed) {
			this.epoch += 1;
			this.revisions = { contacts: -1, settings: -1 };
		}
		this.sessionId = sessionId;
		if (changed) this.emit({ type: "changed", operationChanged: true });
	}
	private markExpired() {
		this.expired = true;
		this.stream?.close();
		this.stream = undefined;
		this.emit({ type: "connection", status: "expired" });
	}
	private async ensureVisitor() {
		if (!this.visitorSession) return;
		if (this.expired)
			throw new ContactServiceError(
				"Sua demonstração expirou. Inicie uma nova para continuar.",
				undefined,
				"session_expired",
			);
		if (!this.visitorReady) {
			const initialize = async () => {
				const info = sessionSchema.parse(
					await this.request("/demo/session", {}),
				);
				this.observe(info.sessionId);
			};
			this.visitorReady = (
				typeof navigator !== "undefined" && navigator.locks
					? navigator.locks.request("chama-demo-session", initialize)
					: initialize()
			).catch((error) => {
				this.visitorReady = undefined;
				throw error;
			});
		}
		await this.visitorReady;
		if (this.listeners.size && !this.stream) this.openStream();
	}
	async renewSession(broadcast = true) {
		this.stream?.close();
		this.stream = undefined;
		this.streamConnected = false;
		this.expired = false;
		this.visitorReady = undefined;
		this.emit({ type: "connection", status: "connecting" });
		try {
			await this.ensureVisitor();
			this.emit({ type: "changed" });
			if (broadcast) this.channel?.postMessage({ type: "renewed" });
		} catch (error) {
			this.markExpired();
			throw error;
		}
	}
	private request(path: string, input?: unknown, signal?: AbortSignal) {
		return this.http.request(path, input, signal);
	}
	private trackRead<T>(read: Promise<T>): Promise<T> {
		this.pendingReads.add(read);
		void read.finally(() => this.pendingReads.delete(read)).catch(() => {});
		return read;
	}
	read(signal?: AbortSignal) {
		return this.trackRead(this.readSettings(signal));
	}
	private async readSettings(signal?: AbortSignal) {
		if (this.visitorSession) await this.ensureVisitor();
		const epoch = this.epoch;
		const result = settingsResultSchema.parse(
			await this.request("/settings", undefined, signal),
		);
		if (epoch !== this.epoch && result.sessionId !== this.sessionId)
			throw new ContactServiceError(
				"A demonstração mudou. Atualize as configurações.",
				undefined,
				"session_changed",
			);
		this.observe(result.sessionId);
		this.revisions.settings = result.revision;
		return result.settings;
	}
	private async changeSettings(path: string, input: object) {
		const sessionId = await this.session();
		const result = settingsResultSchema.parse(
			await this.request(path, { ...input, sessionId }),
		);
		if (result.sessionId !== this.sessionId)
			throw new ContactServiceError(
				"A demonstração mudou. Confira os dados antes de tentar novamente.",
				undefined,
				"session_changed",
			);
		this.emit({ type: "changed" });
		return result.settings;
	}
	async setAvailability(input: AvailabilityChange) {
		const settings = await this.changeSettings("/settings/availability", input);
		const store = settings.stores.find(
			(item) => item.storeId === input.storeId,
		);
		if (!store)
			throw new ContactServiceError(
				"Loja não encontrada.",
				undefined,
				"not_found",
			);
		return store;
	}
	async setAttentionMinutes(minutes: number) {
		return (await this.changeSettings("/settings/attention", { minutes }))
			.attentionMinutes;
	}
	list(options?: AbortSignal | { signal?: AbortSignal }) {
		const signal = options && "aborted" in options ? options : options?.signal;
		return this.trackRead(this.readContacts(signal));
	}
	private async readContacts(signal?: AbortSignal) {
		if (this.visitorSession) await this.ensureVisitor();
		const epoch = this.epoch;
		const snapshot = snapshotSchema.parse(
			await this.request("/contacts", undefined, signal),
		);
		if (epoch !== this.epoch && snapshot.sessionId !== this.sessionId)
			throw new ContactServiceError(
				"A demonstração foi reiniciada. Atualizando os contatos.",
				undefined,
				"session_changed",
			);
		this.observe(snapshot.sessionId);
		// A late older read still needs reconciliation, even if another query read a newer revision.
		this.revisions.contacts = snapshot.revision;
		if (this.streamConnected)
			this.emit({ type: "connection", status: "connected" });
		return snapshot.contacts;
	}
	private async session() {
		if (!this.sessionId) await this.list();
		return this.sessionId;
	}
	private async mutate(path: string, input: object) {
		const sessionId = await this.session();
		const result = resultSchema.parse(
			await this.request(path, { ...input, sessionId }),
		);
		if (result.sessionId !== this.sessionId)
			throw new ContactServiceError(
				"A demonstração foi reiniciada. Confira os dados antes de enviar novamente.",
				undefined,
				"session_changed",
			);
		return result.contact;
	}
	create(
		storeId: string,
		data: RequestData,
		operationId: string,
		allowDuplicate = false,
	) {
		return this.mutate("/contacts", {
			storeId,
			data,
			operationId,
			allowDuplicate,
		});
	}
	private async lifecycle(
		path: string,
		input: ConfirmReturnInput | FinalizeContactInput | ReopenContactInput,
	) {
		const sessionId = await this.session();
		if (input.sessionId !== sessionId)
			throw new ContactServiceError(
				"A operação mudou. Confira os dados atualizados.",
				undefined,
				"session_changed",
			);
		const result = lifecycleResultSchema.parse(await this.request(path, input));
		if (result.sessionId !== this.sessionId)
			throw new ContactServiceError(
				"A operação mudou. Confira os dados atualizados.",
				undefined,
				"session_changed",
			);
		return {
			contact: result.contact,
			operationId: result.operationId,
			eventId: result.eventId,
		};
	}
	confirmReturn(id: string, input: ConfirmReturnInput) {
		return this.lifecycle(
			`/contacts/${encodeURIComponent(id)}/confirm-return`,
			input,
		);
	}
	finalize(id: string, input: FinalizeContactInput) {
		return this.lifecycle(
			`/contacts/${encodeURIComponent(id)}/finalize`,
			input,
		);
	}
	dismiss(id: string, input: FinalizeContactInput) {
		return this.lifecycle(`/contacts/${encodeURIComponent(id)}/dismiss`, input);
	}
	reopen(id: string, input: ReopenContactInput) {
		return this.lifecycle(`/contacts/${encodeURIComponent(id)}/reopen`, input);
	}

	async reset(mode: "examples" | "empty") {
		const sessionId = await this.session();
		const epoch = this.epoch;
		const snapshot = snapshotSchema.parse(
			await this.request("/demo/reset", { sessionId, mode }),
		);
		if (epoch !== this.epoch && snapshot.sessionId !== this.sessionId)
			throw new ContactServiceError(
				"A demonstração mudou novamente. Confira os dados.",
				undefined,
				"session_changed",
			);
		this.observe(snapshot.sessionId);
		this.emit({ type: "changed" });
	}
	private openStream() {
		if (this.stream || !this.listeners.size || this.expired) return;
		const stream = new EventSource(`${this.baseUrl}/events?protocol=3`);
		this.stream = stream;
		stream.addEventListener("expired", () => this.markExpired());
		stream.addEventListener("changed", (event: MessageEvent<string>) => {
			if (this.stream !== stream) return;
			let payload: unknown;
			try {
				payload = JSON.parse(event.data);
			} catch {
				this.emit({ type: "connection", status: "reconnecting" });
				return;
			}
			const parsed = sessionSchema.safeParse(payload);
			if (!parsed.success) {
				this.emit({ type: "connection", status: "reconnecting" });
				return;
			}
			this.observe(parsed.data.sessionId);
			this.streamConnected = true;
			this.retryDelay = 1000;
			void this.reconcile(parsed.data.sessionId, parsed.data.revision);
			this.emit({ type: "connection", status: "connected" });
		});
		stream.onerror = () => {
			if (!this.expired && this.stream === stream) {
				this.streamConnected = false;
				this.emit({ type: "connection", status: "reconnecting" });
				// HTTP distinguishes an expired session if SSE was interrupted before its expiry event.
				this.emit({ type: "changed" });
				if (stream.readyState === 2) {
					stream.close();
					this.stream = undefined;
					this.retryStream();
				}
			}
		};
	}
	private async reconcile(sessionId: string, revision: number) {
		await Promise.allSettled([...this.pendingReads]);
		if (sessionId !== this.sessionId || !this.listeners.size || this.expired)
			return;
		const resources = (["contacts", "settings"] as const).filter(
			(resource) => this.revisions[resource] < revision,
		);
		if (resources.length) this.emit({ type: "changed", resources });
	}

	private retryStream() {
		if (this.listeners.size && !this.expired && !this.retryTimer) {
			this.retryTimer = setTimeout(() => {
				this.retryTimer = undefined;
				this.startStream();
			}, this.retryDelay);
			this.retryDelay = Math.min(this.retryDelay * 2, 15000);
		}
	}
	private startStream() {
		if (!this.visitorSession) {
			this.openStream();
			return;
		}
		void this.ensureVisitor().catch(() => this.retryStream());
	}
	subscribe(listener: (event: ContactServiceEvent) => void) {
		const first = !this.listeners.size;
		this.listeners.add(listener);
		if (first) {
			this.emit({
				type: "connection",
				status: this.expired ? "expired" : "connecting",
			});
			if (typeof window !== "undefined") {
				window.addEventListener("online", this.online);
				window.addEventListener("offline", this.offline);
				window.addEventListener("pagehide", this.pageHide);
				window.addEventListener("pageshow", this.pageShow);
				document.addEventListener("visibilitychange", this.visible);
			}
			if (this.visitorSession && typeof BroadcastChannel !== "undefined") {
				this.channel = new BroadcastChannel("chama-demo-session");
				this.channel.onmessage = (event) => {
					if (event.data?.type === "renewed")
						void this.renewSession(false).catch(() => {});
				};
			}
			this.startStream();
		}
		return () => {
			this.listeners.delete(listener);
			if (!this.listeners.size) {
				if (typeof window !== "undefined") {
					window.removeEventListener("online", this.online);
					window.removeEventListener("offline", this.offline);
					window.removeEventListener("pagehide", this.pageHide);
					window.removeEventListener("pageshow", this.pageShow);
					document.removeEventListener("visibilitychange", this.visible);
				}
				this.stream?.close();
				this.stream = undefined;
				this.streamConnected = false;
				if (this.retryTimer) {
					clearTimeout(this.retryTimer);
					this.retryTimer = undefined;
				}
				this.channel?.close();
				this.channel = undefined;
			}
		};
	}
}
export { HttpContactService };
