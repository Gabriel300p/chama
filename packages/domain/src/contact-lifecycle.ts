import { z } from "zod";
import { requestSchema } from "./schema";

const returnOptions = [
	{ value: "contact_made", label: "Contato realizado", status: "attended" },
	{ value: "no_answer", label: "Loja não atendeu", status: "pending" },
	{
		value: "unavailable_person",
		label: "Responsável indisponível",
		status: "pending",
	},
	{
		value: "phone_problem",
		label: "Problema com o telefone",
		status: "pending",
	},
	{
		value: "wrong_courier",
		label: "Esse pedido não é comigo",
		status: "pending",
	},
	{
		value: "no_longer_needed",
		label: "A Loja não precisa mais do retorno",
		status: "dismissed",
	},
	{ value: "other", label: "Outro motivo", status: "pending" },
] as const;
const reopenOptions = [
	{ value: "not_received", label: "Não recebi o retorno" },
	{
		value: "could_not_talk",
		label: "Houve tentativa, mas não conseguimos conversar",
	},
	{ value: "not_dismissed", label: "Não solicitei a dispensa do retorno" },
	{ value: "other", label: "Outro motivo" },
] as const;
const returnOutcomeSchema = z.enum(returnOptions.map((option) => option.value));
const reopenReasonSchema = z.enum(reopenOptions.map((option) => option.value));
const commentSchema = z
	.string()
	.trim()
	.max(500, "Use até 500 caracteres.")
	.default("");
const returnDataSchema = z
	.object({ outcome: returnOutcomeSchema, comment: commentSchema })
	.refine((data) => data.outcome !== "other" || data.comment.length > 0, {
		message: "Explique o outro motivo.",
		path: ["comment"],
	});
const storeDecisionSchema = z.object({ comment: commentSchema });
const requiredDescriptionSchema = storeDecisionSchema.refine(
	(data) => data.comment.length > 0,
	{
		message: "Descreva por que você precisa desta alteração.",
		path: ["comment"],
	},
);
const reopenDataSchema = requiredDescriptionSchema;
const contactEventSchema = z.object({
	id: z.string().min(1),
	operationId: z.string().optional(),
	kind: z.enum([
		"created",
		"notified",
		"confirmed",
		"return_recorded",
		"reopened",
		"courier_confirmed",
		"store_finalized",
		"store_dismissed",
		"auto_closed",
	]),
	at: z.iso.datetime(),
	actor: z.string(),
	outcome: returnOutcomeSchema.optional(),
	reason: reopenReasonSchema.optional(),
	comment: z.string().max(500).optional(),
});
const contactSchema = requestSchema.extend({
	id: z.string().min(1),
	storeId: z.string().min(1),
	courierId: z.string().min(1),
	store: z.string(),
	courier: z.string(),
	status: z.enum(["pending", "awaiting_store", "closed"]),
	closureKind: z
		.enum([
			"store_confirmed",
			"automatic",
			"store_dismissed",
			"legacy_attended",
			"legacy_dismissed",
		])
		.nullable(),
	courierConfirmedAt: z.iso.datetime().nullable(),
	storeReviewDeadlineAt: z.iso.datetime().nullable(),
	createdAt: z.iso.datetime(),
	attendedAt: z.iso.datetime().nullable(),
	closedAt: z.iso.datetime().nullable(),
	version: z.number().int().nonnegative(),
	operationSessionId: z.uuid(),
	events: z.array(contactEventSchema),
});
// Explicit handoff/fixture migration accepts the preceding representations only here.
const legacyContactSchema = contactSchema
	.omit({
		events: true,
		closedAt: true,
		version: true,
		operationSessionId: true,
		closureKind: true,
		courierConfirmedAt: true,
		storeReviewDeadlineAt: true,
	})
	.extend({
		status: z.enum([
			"pending",
			"attended",
			"dismissed",
			"awaiting_store",
			"closed",
		]),
		closedAt: z.iso.datetime().nullable().optional(),
		version: z.number().int().nonnegative().optional(),
		operationSessionId: z.uuid().optional(),
		closureKind: contactSchema.shape.closureKind.optional(),
		courierConfirmedAt: z.iso.datetime().nullable().optional(),
		storeReviewDeadlineAt: z.iso.datetime().nullable().optional(),
		events: z.array(
			contactEventSchema
				.omit({ id: true })
				.extend({ id: z.string().min(1).optional() }),
		),
	});
function migrateContact(input: unknown, sessionId: string): Contact {
	const c = legacyContactSchema.parse(input);
	const wasAttended = c.status === "attended",
		wasDismissed = c.status === "dismissed";
	const status = wasAttended || wasDismissed ? "closed" : c.status;
	return contactSchema.parse({
		...c,
		status,
		operationSessionId: sessionId,
		version: c.version ?? 0,
		courierConfirmedAt:
			c.courierConfirmedAt ??
			(wasAttended || c.closureKind === "legacy_attended"
				? c.attendedAt
				: null),
		storeReviewDeadlineAt: c.storeReviewDeadlineAt ?? null,
		closureKind: wasAttended
			? "legacy_attended"
			: wasDismissed
				? "legacy_dismissed"
				: (c.closureKind ?? null),
		closedAt: status === "closed" ? (c.closedAt ?? c.attendedAt) : null,
		events: c.events.map((event, index) => ({
			...event,
			id: event.id ?? `${c.id}:legacy:${index}`,
		})),
	});
}
const mutationIdentitySchema = z.object({
	operationId: z.string().min(1).max(100),
	expectedVersion: z.number().int().nonnegative(),
	sessionId: z.uuid(),
});
const confirmReturnSchema = mutationIdentitySchema.extend({
	courierId: z.string().min(1),
});
const storeIdentitySchema = mutationIdentitySchema.extend({
	storeId: z.string().min(1),
});
const finalizeContactSchema = storeDecisionSchema.and(storeIdentitySchema);
const dismissContactSchema = requiredDescriptionSchema.and(storeIdentitySchema);
const reopenContactSchema = reopenDataSchema.and(storeIdentitySchema);
const contactReceiptSchema = z.object({
	contact: contactSchema,
	eventId: z.string().min(1),
	operationId: z.string().min(1),
});
type Contact = z.infer<typeof contactSchema>;
type ContactEvent = z.infer<typeof contactEventSchema>;
type ReturnData = z.infer<typeof returnDataSchema>;
type ReopenData = z.infer<typeof reopenDataSchema>;
type ConfirmReturnInput = z.infer<typeof confirmReturnSchema>;
type FinalizeContactInput = z.infer<typeof finalizeContactSchema>;
type StoreDecisionData = z.infer<typeof storeDecisionSchema>;
type ReopenContactInput = z.infer<typeof reopenContactSchema>;
type ContactReceipt = z.infer<typeof contactReceiptSchema>;
const REOPEN_WINDOW_MS = 24 * 60 * 60 * 1000;
function canReopen(contact: Contact, now = Date.now()) {
	return (
		(contact.status === "awaiting_store" || contact.status === "closed") &&
		(contact.status === "awaiting_store" ||
			(contact.closedAt !== null &&
				now >= Date.parse(contact.closedAt) &&
				now - Date.parse(contact.closedAt) <= REOPEN_WINDOW_MS))
	);
}
function eventLabel(event: Pick<ContactEvent, "kind" | "outcome" | "reason">) {
	if (event.kind === "return_recorded")
		return (
			returnOptions.find((option) => option.value === event.outcome)?.label ??
			"Retorno registrado"
		);
	if (event.kind === "reopened")
		return event.reason
			? `Reaberto · ${reopenOptions.find((option) => option.value === event.reason)?.label ?? "Solicitação da Loja"}`
			: "Solicitação reaberta pela Loja";
	return {
		created: "Solicitação registrada",
		notified: "Entregador avisado",
		confirmed: "Conversa confirmada no fluxo anterior",
		courier_confirmed: "Retorno informado pelo entregador",
		store_finalized: "Finalizada pela Loja",
		store_dismissed: "Dispensada pela Loja",
		auto_closed: "Encerrada automaticamente · Loja não confirmou",
	}[event.kind];
}
function lastContactResult(contact: Contact) {
	return [...contact.events]
		.reverse()
		.find((event) => !["created", "notified"].includes(event.kind));
}
function hasReopened(contact: Contact) {
	return contact.events.some((event) => event.kind === "reopened");
}
function hasResponsibilityIssue(contact: Contact) {
	return contact.events.some((event) => event.outcome === "wrong_courier");
}
export {
	returnOptions,
	reopenOptions,
	returnDataSchema,
	reopenDataSchema,
	contactSchema,
	contactReceiptSchema,
	confirmReturnSchema,
	finalizeContactSchema,
	dismissContactSchema,
	storeDecisionSchema,
	requiredDescriptionSchema,
	reopenContactSchema,
	legacyContactSchema,
	migrateContact,
	canReopen,
	REOPEN_WINDOW_MS,
	eventLabel,
	lastContactResult,
	hasReopened,
	hasResponsibilityIssue,
};
export type {
	Contact,
	ContactEvent,
	ReturnData,
	ReopenData,
	ConfirmReturnInput,
	FinalizeContactInput,
	StoreDecisionData,
	ReopenContactInput,
	ContactReceipt,
};

function contactStatusLabel(contact: Pick<Contact, "status" | "closureKind">) {
	if (contact.status === "pending") return "Aguardando entregador";
	if (contact.status === "awaiting_store") return "Aguardando Loja";
	return closureLabels[contact.closureKind ?? "legacy_attended"];
}
const closureLabels = {
	store_confirmed: "Finalizada pela Loja",
	automatic: "Encerrada automaticamente",
	store_dismissed: "Dispensada pela Loja",
	legacy_attended: "Encerrada no fluxo anterior",
	legacy_dismissed: "Dispensada no fluxo anterior",
} as const;
export { contactStatusLabel, closureLabels };
