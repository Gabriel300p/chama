import {
	type ConfirmReturnInput,
	type Contact,
	type ContactReceipt,
	canReopen,
	confirmReturnSchema,
	ContactServiceError as DemoError,
	dismissContactSchema,
	type FinalizeContactInput,
	finalizeContactSchema,
	migrateContact,
	Participants,
	type RequestData,
	reopenContactSchema,
	requestSchema,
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
			protocolVersion: 3 as const,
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
		this.contacts =
			mode === "examples"
				? seedContacts().map((c) => migrateContact(c, this.sessionId))
				: [];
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
		this.expireReviews();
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
				c.status !== "closed",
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
			closureKind: null,
			courierConfirmedAt: null,
			storeReviewDeadlineAt: null,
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
	/** Settles each elapsed review exactly once, at its original deadline. */
	expireReviews(now = this.now()) {
		let changed = false;
		this.contacts = this.contacts.map((c) => {
			if (
				c.status !== "awaiting_store" ||
				!c.storeReviewDeadlineAt ||
				now < Date.parse(c.storeReviewDeadlineAt)
			)
				return c;
			changed = true;
			this.revision += 1;
			return {
				...c,
				status: "closed",
				closureKind: "automatic",
				closedAt: c.storeReviewDeadlineAt,
				version: c.version + 1,
				events: [
					...c.events,
					{
						id: crypto.randomUUID(),
						kind: "auto_closed",
						at: c.storeReviewDeadlineAt,
						actor: "Sistema",
						comment: "A Loja não confirmou em 24 horas.",
					},
				],
			};
		});
		return changed;
	}
	private change(
		id: string,
		input: ConfirmReturnInput | FinalizeContactInput,
		action: "confirm" | "finalize" | "dismiss" | "reopen",
	) {
		this.assertSession(input.sessionId);
		const changedAt = this.now();
		this.expireReviews(changedAt);
		const signature = JSON.stringify({ id, action, input });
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
				contact: this.list().find((c) => c.id === id) ?? prior.receipt.contact,
			});
		}
		if (this.operations.has(input.operationId))
			throw new DemoError(
				"Esta operação já foi usada.",
				undefined,
				"operation_conflict",
			);
		const contact = this.contacts.find((c) => c.id === id);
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
		const eligible =
			action === "confirm" || action === "dismiss"
				? contact.status === "pending"
				: action === "finalize"
					? contact.status === "awaiting_store"
					: contact.status !== "pending";
		if (contact.version !== input.expectedVersion || !eligible)
			throw new DemoError(
				"Este contato mudou. Confira o histórico atualizado antes de decidir novamente.",
				undefined,
				"stale_contact",
			);
		if (action === "reopen" && !canReopen(contact, this.now()))
			throw new DemoError(
				"O prazo de 24 horas para reabrir terminou. Para uma nova necessidade, solicite outro retorno.",
				undefined,
				"reopen_expired",
			);
		const at = new Date(changedAt).toISOString(),
			eventId = crypto.randomUUID();
		const status =
			action === "confirm"
				? "awaiting_store"
				: action === "reopen"
					? "pending"
					: "closed";
		const kind = {
			confirm: "courier_confirmed",
			finalize: "store_finalized",
			dismiss: "store_dismissed",
			reopen: "reopened",
		} as const;
		const updated: Contact = {
			...contact,
			status,
			version: contact.version + 1,
			operationSessionId: this.sessionId,
			courierConfirmedAt:
				action === "confirm"
					? at
					: action === "reopen"
						? null
						: contact.courierConfirmedAt,
			attendedAt:
				action === "confirm"
					? at
					: action === "reopen"
						? null
						: contact.attendedAt,
			storeReviewDeadlineAt:
				action === "confirm"
					? new Date(changedAt + 86400000).toISOString()
					: null,
			closedAt: status === "closed" ? at : null,
			closureKind:
				action === "finalize"
					? "store_confirmed"
					: action === "dismiss"
						? "store_dismissed"
						: null,
			events: [
				...contact.events,
				{
					id: eventId,
					operationId: input.operationId,
					kind: kind[action],
					at,
					actor: action === "confirm" ? contact.courier : contact.store,
					...("comment" in input ? { comment: input.comment } : {}),
				},
			],
		};
		this.contacts = this.contacts.map((c) => (c.id === id ? updated : c));
		this.revision += 1;
		const receipt = {
			contact: updated,
			eventId,
			operationId: input.operationId,
		};
		this.receipts.set(input.operationId, { signature, receipt });
		return structuredClone(receipt);
	}
	confirmReturn(id: string, input: ConfirmReturnInput) {
		return this.change(id, confirmReturnSchema.parse(input), "confirm");
	}
	finalize(id: string, input: FinalizeContactInput) {
		return this.change(id, finalizeContactSchema.parse(input), "finalize");
	}
	dismiss(id: string, input: FinalizeContactInput) {
		return this.change(id, dismissContactSchema.parse(input), "dismiss");
	}
	reopen(id: string, input: FinalizeContactInput) {
		return this.change(id, reopenContactSchema.parse(input), "reopen");
	}
}
export { ContactStore };
