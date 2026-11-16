import {
	type Contact,
	ContactServiceError as DemoError,
	Participants,
	type RequestData,
	requestSchema,
} from "@chama/domain";
import { seedContacts } from "./fixtures";
import { OperationStore } from "./operation-store";

class ContactStore {
	readonly settings = new OperationStore();
	private contacts: Contact[];
	private operations = new Map<
		string,
		{ signature: string; contact: Contact }
	>();
	sessionId = crypto.randomUUID();
	revision = 0;
	constructor(
		contacts: Contact[] = seedContacts(),
		private readonly maxContacts = Number.POSITIVE_INFINITY,
	) {
		this.contacts = structuredClone(contacts);
	}
	info() {
		return { sessionId: this.sessionId, revision: this.revision };
	}
	list() {
		return structuredClone(this.contacts);
	}
	snapshot() {
		return { ...this.info(), contacts: this.list() };
	}
	assertSession(sessionId: string) {
		if (sessionId !== this.sessionId)
			throw new DemoError(
				"A demonstração foi reiniciada. Confira os dados e tente novamente.",
				undefined,
				"session_changed",
			);
	}
	reset(mode: "examples" | "empty") {
		this.contacts = mode === "examples" ? seedContacts() : [];
		this.operations.clear();
		this.settings.reset();
		this.sessionId = crypto.randomUUID();
		this.revision = 0;
		return this.snapshot();
	}
	create(
		storeId: string,
		input: RequestData,
		operationId: string,
		allowDuplicate = false,
	) {
		const data = requestSchema.parse(input);
		const pair = Participants.find((p) => p.id === storeId);
		if (!pair)
			throw new DemoError("Loja não encontrada.", undefined, "not_found");
		const signature = JSON.stringify({ storeId, data, allowDuplicate });
		const previous = this.operations.get(operationId);
		if (previous) {
			if (previous.signature !== signature)
				throw new DemoError(
					"Confira os dados desta tentativa.",
					undefined,
					"operation_conflict",
				);
			return structuredClone(
				this.contacts.find((row) => row.id === previous.contact.id) ??
					previous.contact,
			);
		}
		this.settings.assertAvailable(storeId);
		const duplicate = this.contacts.find(
			(c) =>
				c.storeId === storeId &&
				c.reference === data.reference &&
				c.status === "pending",
		);
		if (duplicate && !allowDuplicate)
			throw new DemoError(
				"Esta referência já está aguardando retorno.",
				duplicate.id,
				"duplicate",
			);
		if (this.contacts.length >= this.maxContacts)
			throw new DemoError(
				"Esta demonstração atingiu o limite de contatos. Limpe ou restaure os exemplos para continuar.",
				undefined,
				"capacity",
			);
		const now = new Date().toISOString();
		const contact: Contact = {
			...data,
			id: `CH-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
			storeId,
			courierId: pair.courierId,
			store: pair.store,
			courier: pair.courier,
			status: "pending",
			createdAt: now,
			attendedAt: null,
			events: [
				{ kind: "created", at: now, actor: pair.store },
				{ kind: "notified", at: now, actor: "Aviso interno simulado" },
			],
		};
		this.contacts.unshift(contact);
		this.revision += 1;
		this.operations.set(operationId, { signature, contact });
		return structuredClone(contact);
	}
	confirm(id: string, courierId: string) {
		const contact = this.contacts.find(
			(c) => c.id === id && c.courierId === courierId,
		);
		if (!contact)
			throw new DemoError("Contato não encontrado.", undefined, "not_found");
		if (contact.status === "attended") return structuredClone(contact);
		const now = new Date().toISOString();
		const updated: Contact = {
			...contact,
			status: "attended",
			attendedAt: now,
			events: [
				...contact.events,
				{ kind: "confirmed", at: now, actor: contact.courier },
			],
		};
		this.contacts = this.contacts.map((c) => (c.id === id ? updated : c));
		this.revision += 1;
		return structuredClone(updated);
	}
}
export { ContactStore };
