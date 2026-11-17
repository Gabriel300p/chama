import type { Contact } from "@chama/domain";

const now = Date.parse("2026-11-16T13:00:00Z");
export function contact(id: string, minutes = 1): Contact {
	return {
		id,
		reference: id,
		storeId: "esquina",
		store: "McDonald’s",
		courierId: "rafael",
		courier: "Gabriel",
		phone: "11900000001",
		contactName: "Marina",
		message: "Retornar contato.",
		status: "pending",
		createdAt: new Date(now - minutes * 60000).toISOString(),
		attendedAt: null,
		closureKind: null,
		courierConfirmedAt: null,
		storeReviewDeadlineAt: null,
		version: 0,
		closedAt: null,
		operationSessionId: "00000000-0000-4000-8000-000000000001",
		events: [],
	};
}
