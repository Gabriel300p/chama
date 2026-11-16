import {
	type ContactService,
	ContactServiceError,
	type ContactServiceEvent,
	type RequestData,
} from "@chama/domain";
import {
	errorSchema,
	resultSchema,
	sessionSchema,
	snapshotSchema,
} from "./protocol";

class HttpContactService implements ContactService {
	private sessionId: string | undefined;
	private epoch = 0;
	private stream: EventSource | undefined;
	private streamConnected = false;
	private online = () => this.emit({ type: "changed" });
	private offline = () =>
		this.emit({ type: "connection", status: "reconnecting" });
	private listeners = new Set<(event: ContactServiceEvent) => void>();
	constructor(private readonly baseUrl = "/api") {}
	private emit(event: ContactServiceEvent) {
		for (const listener of this.listeners) listener(event);
	}
	private observe(sessionId: string) {
		if (this.sessionId && this.sessionId !== sessionId) this.epoch += 1;
		this.sessionId = sessionId;
	}
	private async request(path: string, input?: unknown): Promise<unknown> {
		let response: Response;
		try {
			response = await fetch(`${this.baseUrl}${path}`, {
				method: input === undefined ? "GET" : "POST",
				headers:
					input === undefined
						? undefined
						: { "Content-Type": "application/json" },
				body: input === undefined ? undefined : JSON.stringify(input),
				cache: "no-store",
				signal: AbortSignal.timeout(10000),
			});
		} catch {
			this.emit({ type: "connection", status: "reconnecting" });
			throw new ContactServiceError(
				"Sem confirmação do serviço. Seus dados foram preservados; tente novamente.",
				undefined,
				"unavailable",
			);
		}
		let payload: unknown;
		try {
			payload = await response.json();
		} catch {
			this.emit({ type: "connection", status: "reconnecting" });
			throw new ContactServiceError(
				"A resposta do serviço foi interrompida. Confira os dados e tente novamente.",
				undefined,
				"unavailable",
			);
		}
		if (!response.ok) {
			if (response.status >= 500)
				this.emit({ type: "connection", status: "reconnecting" });
			const error = errorSchema.safeParse(payload);
			if (error.success) {
				if (error.data.code === "session_changed")
					this.emit({ type: "changed" });
				throw new ContactServiceError(
					error.data.message,
					error.data.existingId,
					error.data.code,
				);
			}
			throw new ContactServiceError(
				"Não foi possível consultar o serviço. Tente novamente.",
				undefined,
				"unavailable",
			);
		}
		return payload;
	}
	async list() {
		const epoch = this.epoch;
		const snapshot = snapshotSchema.parse(await this.request("/contacts"));
		if (epoch !== this.epoch && snapshot.sessionId !== this.sessionId)
			throw new ContactServiceError(
				"A demonstração foi reiniciada. Atualizando os contatos.",
				undefined,
				"session_changed",
			);
		this.observe(snapshot.sessionId);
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
	confirm(id: string, courierId: string) {
		return this.mutate(`/contacts/${encodeURIComponent(id)}/confirm`, {
			courierId,
		});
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
	subscribe(listener: (event: ContactServiceEvent) => void) {
		this.listeners.add(listener);
		if (!this.stream) {
			this.emit({ type: "connection", status: "connecting" });
			if (typeof window !== "undefined") {
				window.addEventListener("online", this.online);
				window.addEventListener("offline", this.offline);
			}
			const stream = new EventSource(`${this.baseUrl}/events`);
			this.stream = stream;
			stream.addEventListener("changed", (event: MessageEvent<string>) => {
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
				this.emit({ type: "changed" });
				this.emit({ type: "connection", status: "connected" });
			});
			stream.onerror = () => {
				this.streamConnected = false;
				this.emit({ type: "connection", status: "reconnecting" });
			};
		}
		return () => {
			this.listeners.delete(listener);
			if (!this.listeners.size) {
				if (typeof window !== "undefined") {
					window.removeEventListener("online", this.online);
					window.removeEventListener("offline", this.offline);
				}
				this.stream?.close();
				this.stream = undefined;
				this.streamConnected = false;
			}
		};
	}
}
export { HttpContactService };
