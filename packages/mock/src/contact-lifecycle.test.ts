import {
	canReopen,
	contactMetrics,
	REOPEN_WINDOW_MS,
	type RecordReturnInput,
	returnOptions,
} from "@chama/domain";
import { describe, expect, it } from "vitest";
import { ContactStore } from "./store";

const request = {
	reference: "B11",
	contactName: "Ana",
	phone: "11900000001",
	message: "Combinar o acesso.",
};
function setup() {
	let now = Date.parse("2026-11-17T12:00:00Z");
	const store = new ContactStore([], Infinity, () => now);
	const contact = store.create("esquina", request, "create");
	const input: RecordReturnInput = {
		outcome: "contact_made",
		comment: "",
		courierId: contact.courierId,
		operationId: "return-1",
		expectedVersion: contact.version,
		sessionId: store.sessionId,
	};
	return {
		store,
		contact,
		input,
		advance: (ms: number) => {
			now += ms;
		},
	};
}
describe("B11 · ciclo compartilhado", () => {
	it.each(
		returnOptions,
	)("registra $label como $status, sem alterar a origem da espera", ({
		value,
		status,
	}) => {
		const { store, contact, input, advance } = setup();
		advance(60000);
		const result = store.recordReturn(contact.id, {
			...input,
			outcome: value,
			comment: "  Registro de contexto.  ",
		});
		expect(result.contact).toMatchObject({
			id: contact.id,
			createdAt: contact.createdAt,
			status,
			version: 1,
		});
		expect(result.contact.events.at(-1)).toMatchObject({
			id: result.eventId,
			operationId: input.operationId,
			actor: contact.courier,
			outcome: value,
			comment: "Registro de contexto.",
		});
		expect(result.contact.attendedAt !== null).toBe(status === "attended");
		expect(result.contact.closedAt !== null).toBe(status !== "pending");
	});
	it("valida motivo, observação e participante sem efeitos parciais", () => {
		const { store, contact, input } = setup();
		for (const patch of [
			{ outcome: "other", comment: "  " },
			{ comment: "x".repeat(501) },
			{ courierId: "luana" },
			{ outcome: "invalid" },
		]) {
			expect(() =>
				store.recordReturn(contact.id, {
					...input,
					...patch,
				} as RecordReturnInput),
			).toThrow();
		}
		expect(store.list()[0]).toEqual(contact);
		expect(store.revision).toBe(1);
	});
	it("recupera recibo sem duplicar e impede ação antiga após a reabertura", () => {
		const { store, contact, input } = setup();
		const receipt = store.recordReturn(contact.id, input);
		expect(store.recordReturn(contact.id, input)).toEqual(receipt);
		const reopened = store.reopen(contact.id, {
			reason: "not_received",
			comment: "Ainda preciso conversar",
			storeId: contact.storeId,
			operationId: "reopen",
			expectedVersion: 1,
			sessionId: store.sessionId,
		});
		expect(reopened.contact).toMatchObject({
			id: contact.id,
			status: "pending",
			closedAt: null,
			attendedAt: null,
			createdAt: contact.createdAt,
			version: 2,
		});
		const recovered = store.recordReturn(contact.id, input);
		expect(recovered.eventId).toBe(receipt.eventId);
		expect(recovered.contact).toEqual(reopened.contact);
		expect(() =>
			store.recordReturn(contact.id, { ...input, operationId: "late-tab" }),
		).toThrow("mudou");
		expect(() =>
			store.recordReturn(contact.id, { ...input, comment: "alterado" }),
		).toThrow("outros dados");
		expect(() =>
			store.reopen(contact.id, {
				reason: "not_received",
				comment: "",
				storeId: contact.storeId,
				operationId: "reopen-twice",
				expectedVersion: 2,
				sessionId: store.sessionId,
			}),
		).toThrow("mudou");
		expect(store.list()[0].events).toHaveLength(4);
	});
	it.each([
		"contact_made",
		"no_longer_needed",
	] as const)("permite contestar %s no limite de 24h e renova a janela após outra finalização", (outcome) => {
		const { store, contact, input, advance } = setup();
		const closed = store.recordReturn(contact.id, {
			...input,
			outcome,
		}).contact;
		advance(REOPEN_WINDOW_MS);
		const data = {
			reason: "not_received" as const,
			comment: "",
			storeId: contact.storeId,
			operationId: "reopen",
			expectedVersion: closed.version,
			sessionId: store.sessionId,
		};
		expect(
			canReopen(closed, Date.parse(closed.closedAt ?? "") + REOPEN_WINDOW_MS),
		).toBe(true);
		const reopened = store.reopen(contact.id, data);
		expect(store.reopen(contact.id, data).eventId).toBe(reopened.eventId);
		advance(1);
		const finalized = store.recordReturn(contact.id, {
			...input,
			operationId: "return-2",
			expectedVersion: reopened.contact.version,
		}).contact;
		expect(finalized.closedAt).not.toBe(closed.closedAt);
		store.reopen(contact.id, {
			...data,
			operationId: "reopen-2",
			expectedVersion: finalized.version,
		});
	});
	it("recusa prazo vencido, Outra razão vazia e outra Loja", () => {
		const { store, contact, input, advance } = setup();
		store.recordReturn(contact.id, input);
		const data = {
			reason: "not_received" as const,
			comment: "",
			storeId: contact.storeId,
			operationId: "reopen",
			expectedVersion: 1,
			sessionId: store.sessionId,
		};
		expect(() =>
			store.reopen(contact.id, { ...data, storeId: "central" }),
		).toThrow("participante");
		expect(() =>
			store.reopen(contact.id, { ...data, reason: "other", comment: "   " }),
		).toThrow();
		advance(REOPEN_WINDOW_MS + 1);
		expect(() => store.reopen(contact.id, data)).toThrow("24 horas");
		expect(store.list()[0].version).toBe(1);
	});
	it("recusa rascunhos de uma operação anterior e concorrência entre tentativas", () => {
		const { store, contact, input } = setup();
		store.recordReturn(contact.id, { ...input, outcome: "no_answer" });
		expect(() =>
			store.recordReturn(contact.id, { ...input, operationId: "concurrent" }),
		).toThrow("mudou");
		store.reset("empty");
		expect(() => store.recordReturn(contact.id, input)).toThrow("reiniciada");
	});
	it("conta dispensas separadas e retira atendimento reaberto da média atual", () => {
		const { store, contact, input, advance } = setup();
		advance(60000);
		store.recordReturn(contact.id, input);
		const second = store.create("central", request, "second");
		store.recordReturn(second.id, {
			...input,
			operationId: "dismiss",
			outcome: "no_longer_needed",
			expectedVersion: 0,
		});
		expect(contactMetrics(store.list())).toEqual({
			total: 2,
			attended: 1,
			dismissed: 1,
			pending: 0,
			averageMinutes: 1,
		});
		store.reopen(contact.id, {
			reason: "not_received",
			comment: "",
			storeId: contact.storeId,
			expectedVersion: 1,
			sessionId: store.sessionId,
			operationId: "reopen",
		});
		expect(contactMetrics(store.list())).toEqual({
			total: 2,
			attended: 0,
			dismissed: 1,
			pending: 1,
			averageMinutes: null,
		});
	});
});
