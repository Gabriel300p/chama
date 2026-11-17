import {
	attentionMinutesSchema,
	availabilityChangeSchema,
	confirmReturnSchema,
	contactReceiptSchema,
	contactSchema,
	dismissContactSchema,
	finalizeContactSchema,
	legacyContactSchema,
	reopenContactSchema,
	requestSchema,
} from "@chama/domain";
import { z } from "zod";

const sessionSchema = z.object({
	sessionId: z.uuid(),
	revision: z.number().int().nonnegative(),
	protocolVersion: z.literal(3),
});
const snapshotSchema = sessionSchema.extend({
	contacts: z.array(contactSchema),
});
const resultSchema = sessionSchema.extend({ contact: contactSchema });
const createSchema = z.object({
	sessionId: z.uuid(),
	storeId: z.string().min(1),
	data: requestSchema,
	operationId: z.string().min(1).max(100),
	allowDuplicate: z.boolean().default(false),
});
const lifecycleResultSchema = sessionSchema.and(contactReceiptSchema);
const confirmSchema = confirmReturnSchema;
const finalizeSchema = finalizeContactSchema;
const dismissSchema = dismissContactSchema;
const reopenSchema = reopenContactSchema;
const handoffSchema = sessionSchema.omit({ protocolVersion: true }).extend({
	protocolVersion: z.union([z.literal(2), z.literal(3)]).optional(),
	contacts: z.array(legacyContactSchema),
	operations: z
		.array(
			z.tuple([
				z.string(),
				z.object({ signature: z.string(), contact: legacyContactSchema }),
			]),
		)
		.default([]),
	receipts: z
		.array(
			z.tuple([
				z.string(),
				z.object({
					signature: z.string(),
					receipt: contactReceiptSchema.extend({
						contact: legacyContactSchema,
					}),
				}),
			]),
		)
		.default([]),
});
const resetSchema = z.object({
	sessionId: z.uuid(),
	mode: z.enum(["examples", "empty"]),
});
const errorSchema = z.object({
	message: z.string(),
	existingId: z.string().optional(),
	code: z.enum([
		"unknown",
		"validation",
		"duplicate",
		"operation_conflict",
		"not_found",
		"session_changed",
		"unavailable",
		"capacity",
		"session_expired",
		"paused",
		"stale_contact",
		"reopen_expired",
	]),
});
export {
	sessionSchema,
	snapshotSchema,
	resultSchema,
	createSchema,
	lifecycleResultSchema,
	confirmSchema,
	finalizeSchema,
	dismissSchema,
	reopenSchema,
	handoffSchema,
	resetSchema,
	errorSchema,
};

const settingsSchema = z.object({
	attentionMinutes: attentionMinutesSchema,
	stores: z.array(
		z.object({
			storeId: z.string(),
			paused: z.boolean(),
			reason: z.string().nullable(),
		}),
	),
});
const settingsResultSchema = sessionSchema.extend({ settings: settingsSchema });
const availabilitySchema = availabilityChangeSchema.and(
	z.object({ sessionId: z.uuid() }),
);
const attentionSchema = z.object({
	sessionId: z.uuid(),
	minutes: attentionMinutesSchema,
});
export { settingsResultSchema, availabilitySchema, attentionSchema };
