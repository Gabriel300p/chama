import { z } from "zod";
import type { Contact } from "./contracts";

const DEFAULT_ATTENTION_MINUTES = 15;
const attentionMinutesSchema = z
	.number({ error: "Informe um número inteiro de minutos." })
	.int("Use minutos inteiros.")
	.min(1, "Informe pelo menos 1 minuto.")
	.max(Number.MAX_SAFE_INTEGER, "Informe um valor menor.");
const pauseReasonSchema = z
	.string()
	.trim()
	.min(1, "Informe o motivo da pausa.")
	.max(500, "Use até 500 caracteres.");
const availabilityChangeSchema = z.discriminatedUnion("paused", [
	z.object({
		storeId: z.string().min(1),
		paused: z.literal(true),
		reason: pauseReasonSchema,
	}),
	z.object({ storeId: z.string().min(1), paused: z.literal(false) }),
]);
interface StoreAvailability {
	storeId: string;
	paused: boolean;
	reason: string | null;
}
interface AdminOperationSettings {
	attentionMinutes: number;
	stores: StoreAvailability[];
}
type AvailabilityChange = z.infer<typeof availabilityChangeSchema>;
interface AdminOperationService {
	subscribe?(
		listener: (event: import("./contracts").ContactServiceEvent) => void,
	): () => void;
	read(signal?: AbortSignal): Promise<AdminOperationSettings>;
	setAvailability(input: AvailabilityChange): Promise<StoreAvailability>;
	setAttentionMinutes(minutes: number): Promise<number>;
}
function needsAttention(
	contact: Pick<Contact, "status" | "createdAt">,
	minutes: number,
	now = Date.now(),
) {
	return (
		contact.status === "pending" &&
		now - Date.parse(contact.createdAt) >= minutes * 60000
	);
}
export {
	DEFAULT_ATTENTION_MINUTES,
	attentionMinutesSchema,
	pauseReasonSchema,
	availabilityChangeSchema,
	needsAttention,
};
export type {
	StoreAvailability,
	AdminOperationSettings,
	AvailabilityChange,
	AdminOperationService,
};
