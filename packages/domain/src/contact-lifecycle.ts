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
const reopenDataSchema = z
	.object({ reason: reopenReasonSchema, comment: commentSchema })
	.refine((data) => data.reason !== "other" || data.comment.length > 0, {
		message: "Explique o outro motivo.",
		path: ["comment"],
	});
const contactEventSchema = z.object({
	id: z.string().min(1),
	operationId: z.string().optional(),
	kind: z.enum([
		"created",
		"notified",
		"confirmed",
		"return_recorded",
		"reopened",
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
	status: z.enum(["pending", "attended", "dismissed"]),
	createdAt: z.iso.datetime(),
	attendedAt: z.iso.datetime().nullable(),
	closedAt: z.iso.datetime().nullable(),
	version: z.number().int().nonnegative(),
	operationSessionId: z.uuid(),
	events: z.array(contactEventSchema),
});
// Only the explicit snapshot/fixture migration accepts the pre-B11 representation.
const legacyContactSchema = contactSchema
	.omit({
		events: true,
		closedAt: true,
		version: true,
		operationSessionId: true,
	})
	.extend({
		closedAt: z.iso.datetime().nullable().optional(),
		version: z.number().int().nonnegative().optional(),
		operationSessionId: z.uuid().optional(),
		events: z.array(
			contactEventSchema
				.omit({ id: true })
				.extend({ id: z.string().min(1).optional() }),
		),
	});
function migrateContact(input: unknown, sessionId: string): Contact {
	const contact = legacyContactSchema.parse(input);
	return {
		...contact,
		operationSessionId: sessionId,
		version: contact.version ?? 0,
		closedAt:
			contact.status === "pending"
				? null
				: (contact.closedAt ?? contact.attendedAt),
		events: contact.events.map((event, index) => ({
			...event,
			id: event.id ?? `${contact.id}:legacy:${index}`,
		})),
	};
}
const mutationIdentitySchema = z.object({
	operationId: z.string().min(1).max(100),
	expectedVersion: z.number().int().nonnegative(),
	sessionId: z.uuid(),
});
const recordReturnSchema = returnDataSchema.and(
	mutationIdentitySchema.extend({ courierId: z.string().min(1) }),
);
const reopenContactSchema = reopenDataSchema.and(
	mutationIdentitySchema.extend({ storeId: z.string().min(1) }),
);
const contactReceiptSchema = z.object({
	contact: contactSchema,
	eventId: z.string().min(1),
	operationId: z.string().min(1),
});
type Contact = z.infer<typeof contactSchema>;
type ContactEvent = z.infer<typeof contactEventSchema>;
type ReturnData = z.infer<typeof returnDataSchema>;
type ReopenData = z.infer<typeof reopenDataSchema>;
type RecordReturnInput = z.infer<typeof recordReturnSchema>;
type ReopenContactInput = z.infer<typeof reopenContactSchema>;
type ContactReceipt = z.infer<typeof contactReceiptSchema>;
const REOPEN_WINDOW_MS = 24 * 60 * 60 * 1000;
function canReopen(contact: Contact, now = Date.now()) {
	return (
		contact.status !== "pending" &&
		contact.closedAt !== null &&
		now >= Date.parse(contact.closedAt) &&
		now - Date.parse(contact.closedAt) <= REOPEN_WINDOW_MS
	);
}
function eventLabel(event: Pick<ContactEvent, "kind" | "outcome" | "reason">) {
	if (event.kind === "return_recorded")
		return (
			returnOptions.find((option) => option.value === event.outcome)?.label ??
			"Retorno registrado"
		);
	if (event.kind === "reopened")
		return `Reaberto · ${reopenOptions.find((option) => option.value === event.reason)?.label ?? "Contestação da Loja"}`;
	return {
		created: "Solicitação registrada",
		notified: "Entregador avisado",
		confirmed: "Conversa confirmada",
	}[event.kind];
}
function lastContactResult(contact: Contact) {
	return [...contact.events]
		.reverse()
		.find((event) =>
			["return_recorded", "reopened", "confirmed"].includes(event.kind),
		);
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
	recordReturnSchema,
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
	RecordReturnInput,
	ReopenContactInput,
	ContactReceipt,
};
