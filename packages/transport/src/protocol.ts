import {
	attentionMinutesSchema,
	availabilityChangeSchema,
	requestSchema,
} from "@chama/domain";
import { z } from "zod";

const sessionSchema = z.object({
	sessionId: z.uuid(),
	revision: z.number().int().nonnegative(),
});
const contactSchema = requestSchema.extend({
	id: z.string().min(1),
	storeId: z.string().min(1),
	courierId: z.string().min(1),
	store: z.string(),
	courier: z.string(),
	status: z.enum(["pending", "attended"]),
	createdAt: z.iso.datetime(),
	attendedAt: z.iso.datetime().nullable(),
	events: z.array(
		z.object({
			kind: z.enum(["created", "notified", "confirmed"]),
			at: z.iso.datetime(),
			actor: z.string(),
		}),
	),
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
const confirmSchema = z.object({
	sessionId: z.uuid(),
	courierId: z.string().min(1),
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
	]),
});
export {
	sessionSchema,
	snapshotSchema,
	resultSchema,
	createSchema,
	confirmSchema,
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
