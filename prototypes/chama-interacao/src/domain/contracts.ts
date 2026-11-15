import { z } from "zod";
import { requestSchema } from "#/domain/chama/schema";
import type { ContactRequest } from "#/domain/chama/types";

const RoleSchema = z.enum(["store", "courier"]);
const CreateSchema = z.object({
	sessionId: z.string().min(1),
	storeId: z.string().min(1),
	operationId: z.string().min(1),
	allowDuplicate: z.boolean().default(false),
	data: requestSchema,
});
const AttendanceSchema = z.object({
	sessionId: z.string().min(1),
	courierId: z.string().min(1),
});
type Role = z.infer<typeof RoleSchema>;
type CreateInput = z.input<typeof CreateSchema>;
type AttendanceInput = z.infer<typeof AttendanceSchema>;
interface Pair {
	id: string;
	storeName: string;
	courierId: string;
	courierName: string;
	phone: string;
}
interface PrototypeContact extends Omit<ContactRequest, "driverPhone"> {
	storeId: string;
	courierId: string;
}
interface Scenario {
	sessionId: string;
	pairs: Pair[];
	paused: string[];
}
interface ContactSnapshot {
	sessionId: string;
	contacts: PrototypeContact[];
}
interface Envelope<T> {
	success: boolean;
	data?: T;
	message?: string;
	code?: string;
	existingId?: string;
}
type Fault = "none" | "create" | "uncertain" | "attendance" | "query";
const API_PREFIX = "/__prototype/api";
const QUERY_KEYS = {
	SCENARIO: "prototype-scenario",
	CONTACTS: "prototype-contacts",
} as const;

export { API_PREFIX, AttendanceSchema, CreateSchema, QUERY_KEYS, RoleSchema };
export type {
	AttendanceInput,
	ContactSnapshot,
	CreateInput,
	Envelope,
	Fault,
	Pair,
	PrototypeContact,
	Role,
	Scenario,
};
