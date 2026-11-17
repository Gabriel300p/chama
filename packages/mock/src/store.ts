import {
	type Contact,
	type ContactReceipt,
	canReopen,
	ContactServiceError as DemoError,
	migrateContact,
	Participants,
	type RecordReturnInput,
	type ReopenContactInput,
	type RequestData,
	recordReturnSchema,
	reopenContactSchema,
	requestSchema,
	returnOptions,
} from "@chama/domain";
import { seedContacts } from "./fixtures";
import { OperationStore } from "./operation-store";

class ContactStore {
	readonly settings = new OperationStore();
	private contacts: Contact[];
	private receipts = new Map<
		string,
		{ signature: string; receipt: ContactReceipt }
	>();
	private operations = new Map<
		string,
		{ signature: string; contact: Contact }
	>();
	sessionId = crypto.randomUUID();
	revision = 0;
	constructor(
		contacts: unknown[] = seedContacts(),
		private readonly maxContacts = Number.POSITIVE_INFINITY,
		private readonly now = Date.now,
	) {
		this.contacts = contacts.map((contact) =>
			migrateContact(contact, this.sessionId),
		);
	}
	info() {
		return {
			sessionId: this.sessionId,
			revision: this.revision,
			protocolVersion: 2 as const,
		};
	}
	list() {
		return structuredClone(
			this.contacts.map((contact) => ({
				...contact,
				operationSessionId: this.sessionId,
			})),
		);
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
		this.receipts.clear();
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
		if (this.receipts.has(operationId))
			throw new DemoError(
				"Esta operação já foi usada.",
				undefined,
				"operation_conflict",
			);
		const previous = this.operations.get(operationId);
		if (previous) {
			if (previous.signature !== signature)
				throw new DemoError(
					"Confira os dados desta tentativa.",
					undefined,
					"operation_conflict",
				);
			return structuredClone(
				this.list().find((row) => row.id === previous.contact.id) ??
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
		const now = new Date(this.now()).toISOString();
		const contact: Contact = {
			...data,
			id: `CH-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
			storeId,
			courierId: pair.courierId,
			store: pair.store,
			courier: pair.courier,
			status: "pending",
			version: 0,
			closedAt: null,
			operationSessionId: this.sessionId,
			createdAt: now,
			attendedAt: null,
			events: [
				{
					id: crypto.randomUUID(),
					kind: "created",
					at: now,
					actor: pair.store,
				},
				{
					id: crypto.randomUUID(),
					kind: "notified",
					at: now,
					actor: "Aviso interno simulado",
				},
			],
		};
		this.contacts.unshift(contact);
		this.revision += 1;
		this.operations.set(operationId, { signature, contact });
		return structuredClone(contact);
	}
	/** Private deployment handoff; API contact snapshots deliberately omit operation receipts. */
	handoffSnapshot() {
		return {
			...this.snapshot(),
			settings: this.settings.read(),
			operations: [...this.operations],
			receipts: [...this.receipts],
		};
	}
	restoreOperations(
		operations: [string, { signature: string; contact: Contact }][],
		receipts: [string, { signature: string; receipt: ContactReceipt }][],
	) {
		this.operations = new Map(operations);
		this.receipts = new Map(receipts);
	}
	private change(
		id: string,
		input: RecordReturnInput | ReopenContactInput,
		kind: "return_recorded" | "reopened",
	) {
		this.assertSession(input.sessionId);
		const signature = JSON.stringify({ id, kind, input });
		const prior = this.receipts.get(input.operationId);
		if (prior) {
			if (prior.signature !== signature)
				throw new DemoError(
					"Esta operação já foi usada com outros dados. Confira o contato.",
					undefined,
					"operation_conflict",
				);
			return structuredClone({
				...prior.receipt,
				contact:
					this.list().find((contact) => contact.id === id) ??
					prior.receipt.contact,
			});
		}
		if (this.operations.has(input.operationId))
			throw new DemoError(
				"Esta operação já foi usada. Confira o contato.",
				undefined,
				"operation_conflict",
			);
		const contact = this.contacts.find((row) => row.id === id);
		if (
			!contact ||
			("courierId" in input
				? input.courierId !== contact.courierId
				: input.storeId !== contact.storeId)
		)
			throw new DemoError(
				"Contato não encontrado para este participante.",
				undefined,
				"not_found",
			);
		if (
			contact.version !== input.expectedVersion ||
			(kind === "reopened"
				? contact.status === "pending"
				: contact.status !== "pending")
		)
			throw new DemoError(
				"Este contato mudou. Confira o histórico atualizado antes de registrar novamente.",
				undefined,
				"stale_contact",
			);
		if (kind === "reopened" && !canReopen(contact, this.now()))
			throw new DemoError(
				"O prazo de 24 horas para contestar terminou. Para uma nova necessidade, solicite outro retorno.",
				undefined,
				"reopen_expired",
			);
		const at = new Date(this.now()).toISOString();
		const eventId = crypto.randomUUID();
		const status =
			"outcome" in input
				? (returnOptions.find((option) => option.value === input.outcome)
						?.status ?? "pending")
				: "pending";
		const updated: Contact = {
			...contact,
			operationSessionId: this.sessionId,
			version: contact.version + 1,
			status,
			closedAt: status === "pending" ? null : at,
			attendedAt: status === "attended" ? at : null,
			events: [
				...contact.events,
				{
					id: eventId,
					operationId: input.operationId,
					kind,
					at,
					actor: kind === "reopened" ? contact.store : contact.courier,
					comment: input.comment,
					...("outcome" in input
						? { outcome: input.outcome }
						: { reason: input.reason }),
				},
			],
		};
		this.contacts = this.contacts.map((row) => (row.id === id ? updated : row));
		this.revision += 1;
		const receipt = {
			contact: updated,
			eventId,
			operationId: input.operationId,
		};
		this.receipts.set(input.operationId, { signature, receipt });
		return structuredClone(receipt);
	}
	recordReturn(id: string, input: RecordReturnInput) {
		return this.change(id, recordReturnSchema.parse(input), "return_recorded");
	}
	reopen(id: string, input: ReopenContactInput) {
		return this.change(id, reopenContactSchema.parse(input), "reopened");
	}
}
export { ContactStore };
