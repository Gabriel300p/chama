import { ContactServiceError, type ContactServiceEvent } from "@chama/domain";
import { errorSchema } from "./protocol";
import { requestLifetime } from "./request-lifetime";

interface HttpEvents {
	emit(event: ContactServiceEvent): void;
	expire(): void;
	observeDate(date: string | null): void;
}
/** JSON request lifetime and error translation; session and SSE policy stay in the service. */
class ContactHttpClient {
	constructor(
		private readonly baseUrl: string,
		private readonly events: HttpEvents,
	) {}
	async request(
		path: string,
		input?: unknown,
		signal?: AbortSignal,
	): Promise<unknown> {
		const lifetime = requestLifetime(signal);
		try {
			signal?.throwIfAborted();
			let response: Response;
			try {
				response = await fetch(`${this.baseUrl}${path}`, {
					method: input === undefined ? "GET" : "POST",
					headers: {
						"X-Chama-Protocol": "3",
						...(input === undefined
							? {}
							: { "Content-Type": "application/json" }),
					},
					body: input === undefined ? undefined : JSON.stringify(input),
					cache: "no-store",
					signal: lifetime.signal,
				});
			} catch {
				if (signal?.aborted)
					throw signal.reason ?? new DOMException("Cancelled", "AbortError");
				this.events.emit({ type: "connection", status: "reconnecting" });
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
				if (signal?.aborted)
					throw signal.reason ?? new DOMException("Cancelled", "AbortError");
				this.events.emit({ type: "connection", status: "reconnecting" });
				throw new ContactServiceError(
					"A resposta do serviço foi interrompida. Confira os dados e tente novamente.",
					undefined,
					"unavailable",
				);
			}
			if (!response.ok) {
				if (response.status >= 500)
					this.events.emit({ type: "connection", status: "reconnecting" });
				const error = errorSchema.safeParse(payload);
				if (error.success) {
					if (error.data.code === "session_expired") this.events.expire();
					if (error.data.code === "session_changed")
						this.events.emit({ type: "changed" });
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
			if (
				!payload ||
				typeof payload !== "object" ||
				!("protocolVersion" in payload) ||
				payload.protocolVersion !== 3
			)
				throw new ContactServiceError(
					"O Chama foi atualizado. Recarregue esta página para continuar.",
					undefined,
					"unavailable",
				);
			this.events.observeDate(response.headers.get("date"));
			return payload;
		} finally {
			lifetime.dispose();
		}
	}
}
export { ContactHttpClient };
