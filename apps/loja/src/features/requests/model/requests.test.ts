import { type Contact, Participants } from "@chama/domain";
import { describe, expect, it } from "vitest";
import { pendingContacts } from "./pending";
import { draftAfterSend, initialDraft } from "./session";

function contact(
	index: number,
	status: Contact["status"] = "pending",
): Contact {
	return {
		...Participants[0],
		id: String(index),
		storeId: "esquina",
		reference: String(index),
		phone: "11900000001",
		contactName: "Marina",
		message: "Combinar o acesso.",
		status,
		createdAt: new Date(index * 1000).toISOString(),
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
describe("Solicitante", () => {
	it("mostra todas as pendências recentes primeiro sem alterar os registros originais", () => {
		const contacts = [
			contact(1),
			contact(4),
			contact(2),
			contact(3),
			contact(5, "closed"),
		];
		expect(pendingContacts(contacts).map((row) => row.id)).toEqual([
			"4",
			"3",
			"2",
			"1",
		]);
		expect(contacts.map((row) => row.id)).toEqual(["1", "4", "2", "3", "5"]);
	});
	it("limpa somente o pedido após enviar e mantém o contato editado", () => {
		const data = {
			reference: "0",
			message: "Combinar acesso.",
			contactName: "Ana",
			phone: "21999990000",
		};
		expect(draftAfterSend(data)).toEqual({
			reference: "",
			message: "",
			contactName: "Ana",
			phone: "(21) 99999-0000",
		});
		expect(data.reference).toBe("0");
	});
	it("fornece contato inicial próprio para cada loja", () => {
		expect(initialDraft(Participants[0]).phone).not.toBe(
			initialDraft(Participants[1]).phone,
		);
	});
});
