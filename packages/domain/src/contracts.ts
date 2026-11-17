import type { RequestData } from "./schema";

interface Participant {
	id: string;
	store: string;
	courier: string;
	courierId: string;
	phone: string;
	internalPhone: string;
	initials: string;
}
interface ContactEvent {
	kind: "created" | "notified" | "confirmed";
	at: string;
	actor: string;
}
interface Contact extends RequestData {
	id: string;
	storeId: string;
	courierId: string;
	store: string;
	courier: string;
	status: "pending" | "attended";
	createdAt: string;
	attendedAt: string | null;
	events: ContactEvent[];
}
type ContactConnectionStatus =
	| "connecting"
	| "connected"
	| "reconnecting"
	| "expired";
type ContactServiceEvent =
	| {
			type: "changed";
			resources?: ("contacts" | "settings")[];
			operationChanged?: true;
	  }
	| { type: "connection"; status: ContactConnectionStatus };
type ResetMode = "empty" | "examples";
interface ContactService {
	/** Current service time, when the transport can synchronize it. */
	now?(): number;
	reset?(mode: ResetMode): Promise<void>;
	renewSession?(): Promise<void>;
	subscribe?(listener: (event: ContactServiceEvent) => void): () => void;
	list(options?: AbortSignal | { signal?: AbortSignal }): Promise<Contact[]>;
	create(
		storeId: string,
		data: RequestData,
		operationId: string,
		allowDuplicate?: boolean,
	): Promise<Contact>;
	confirm(id: string, courierId: string): Promise<Contact>;
}

export type {
	Participant,
	Contact,
	ContactEvent,
	ContactService,
	ResetMode,
	ContactConnectionStatus,
	ContactServiceEvent,
};
