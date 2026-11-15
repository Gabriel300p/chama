import {
	type Contact,
	type ContactService,
	Participants,
	type RequestData,
	requestSchema,
} from "@chama/domain";
import { seedContacts } from "./fixtures";

type DemoScenario =
	| "normal"
	| "empty"
	| "error"
	| "loading"
	| "incoming"
	| "long";
class DemoError extends Error {
	constructor(
		message: string,
		readonly existingId?: string,
	) {
		super(message);
	}
}
class LocalContactService implements ContactService {
	private contacts: Contact[];
	private operations = new Map<
		string,
		{ signature: string; contact: Contact }
	>();
	private fault = false;
	private incomingAdded = false;
	private reads = 0;
	constructor(readonly scenario: DemoScenario = "normal") {
		this.contacts = scenario === "empty" ? [] : seedContacts();
		if (scenario === "long" && this.contacts[0]) {
			this.contacts[0].message =
				"O cliente pediu para receber pela entrada lateral, ao lado da portaria. Precisamos combinar o acesso antes da chegada. "
					.repeat(5)
					.slice(0, 500);
		}
	}
	private async wait() {
		await new Promise((resolve) =>
			setTimeout(resolve, this.scenario === "loading" ? 1800 : 350),
		);
		if (this.scenario === "error" || this.fault) {
			this.fault = false;
			throw new DemoError("Não foi possível concluir. Tente novamente.");
		}
	}
	failNext() {
		this.fault = true;
	}
	async list() {
		await this.wait();
		this.reads += 1;
		if (this.scenario === "incoming" && this.reads > 1 && !this.incomingAdded) {
			this.incomingAdded = true;
			await this.addIncoming();
		}
		return structuredClone(this.contacts);
	}
	async create(
		storeId: string,
		input: RequestData,
		operationId: string,
		allowDuplicate = false,
	) {
		await this.wait();
		const data = requestSchema.parse(input);
		const pair = Participants.find((p) => p.id === storeId);
		if (!pair) throw new DemoError("Loja não encontrada.");
		const signature = JSON.stringify({ storeId, data, allowDuplicate });
		const previous = this.operations.get(operationId);
		if (previous) {
			if (previous.signature !== signature)
				throw new DemoError("Confira os dados desta tentativa.");
			return structuredClone(previous.contact);
		}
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
		this.operations.set(operationId, { signature, contact });
		return structuredClone(contact);
	}
	async confirm(id: string, courierId: string) {
		await this.wait();
		const contact = this.contacts.find(
			(c) => c.id === id && c.courierId === courierId,
		);
		if (!contact) throw new DemoError("Contato não encontrado.");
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
		return structuredClone(updated);
	}
	async addIncoming(storeId = "esquina") {
		const pair = Participants.find((p) => p.id === storeId);
		if (!pair) throw new DemoError("Loja não encontrada.");
		return this.create(
			storeId,
			{
				reference: `N${this.contacts.length + 1}`,
				contactName: "Marina",
				phone: pair.phone,
				message:
					"Chegou uma nova informação sobre esta entrega. Pode retornar para a loja?",
			},
			crypto.randomUUID(),
		);
	}
}
export { LocalContactService, DemoError };
export type { DemoScenario };
