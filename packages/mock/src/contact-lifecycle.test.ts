import {
	canReopen,
	contactMetrics,
	hasReopened,
	REOPEN_WINDOW_MS,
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
	const confirm = {
		courierId: contact.courierId,
		operationId: "confirm",
		expectedVersion: 0,
		sessionId: store.sessionId,
	};
	const decision = (
		version: number,
		operationId = "decision",
		comment = "Preciso combinar o acesso",
	) => ({
		storeId: contact.storeId,
		expectedVersion: version,
		operationId,
		sessionId: store.sessionId,
		comment,
	});
	return {
		store,
		contact,
		confirm,
		decision,
		advance: (ms: number) => {
			now += ms;
		},
		now: () => now,
	};
}
describe("B11 revisado · decisão da Loja", () => {
	it("o deslize informa retorno e aguarda a Loja; finalizar não altera tempo de retorno", () => {
		const { store, contact, confirm, decision, advance } = setup();
		advance(60000);
		const informed = store.confirmReturn(contact.id, confirm).contact;
		expect(informed).toMatchObject({
			status: "awaiting_store",
			closedAt: null,
			closureKind: null,
			createdAt: contact.createdAt,
			version: 1,
		});
		expect(
			Date.parse(informed.storeReviewDeadlineAt ?? "") -
				Date.parse(informed.courierConfirmedAt ?? ""),
		).toBe(REOPEN_WINDOW_MS);
		advance(3600000);
		const closed = store.finalize(
			contact.id,
			decision(1, "finalize", ""),
		).contact;
		expect(closed).toMatchObject({
			status: "closed",
			closureKind: "store_confirmed",
			courierConfirmedAt: informed.courierConfirmedAt,
			storeReviewDeadlineAt: null,
		});
		expect(closed.events.at(-1)?.kind).toBe("store_finalized");
		expect(contactMetrics(store.list())).toMatchObject({
			attended: 1,
			closed: 1,
			averageMinutes: 1,
		});
	});
	it("reabre com descrição, mesmo ID e origem; outro deslize inicia novo prazo", () => {
		const { store, contact, confirm, decision, advance } = setup();
		const first = store.confirmReturn(contact.id, confirm).contact;
		advance(3600000);
		const reopened = store.reopen(
			contact.id,
			decision(1, "reopen", "  Ainda preciso de retorno  "),
		).contact;
		expect(reopened).toMatchObject({
			id: contact.id,
			createdAt: contact.createdAt,
			status: "pending",
			version: 2,
			courierConfirmedAt: null,
			attendedAt: null,
			storeReviewDeadlineAt: null,
			closedAt: null,
		});
		expect(reopened.events.at(-1)?.comment).toBe("Ainda preciso de retorno");
		expect(hasReopened(reopened)).toBe(true);
		const next = store.confirmReturn(contact.id, {
			...confirm,
			expectedVersion: 2,
			operationId: "confirm-2",
		}).contact;
		expect(
			Date.parse(next.storeReviewDeadlineAt ?? "") -
				Date.parse(first.storeReviewDeadlineAt ?? ""),
		).toBe(3600000);
		expect(contactMetrics([reopened])).toMatchObject({
			pending: 1,
			attended: 0,
			averageMinutes: null,
		});
	});
	it("dispensa antes do retorno sem contar conversa e exige descrição", () => {
		const { store, contact, decision } = setup();
		expect(() =>
			store.dismiss(contact.id, decision(0, "empty", "  ")),
		).toThrow();
		const dismissed = store.dismiss(contact.id, decision(0)).contact;
		expect(dismissed).toMatchObject({
			status: "closed",
			closureKind: "store_dismissed",
			courierConfirmedAt: null,
		});
		expect(contactMetrics([dismissed])).toMatchObject({
			dismissed: 1,
			attended: 0,
			averageMinutes: null,
		});
		expect(() => store.reopen(contact.id, decision(1, "blank", ""))).toThrow();
		expect(() =>
			store.reopen(contact.id, decision(1, "long", "x".repeat(501))),
		).toThrow();
	});
	it("encerra exatamente no prazo; varredura tardia não amplia a janela e não duplica evento", () => {
		const { store, contact, confirm, advance } = setup();
		const informed = store.confirmReturn(contact.id, confirm).contact;
		advance(REOPEN_WINDOW_MS - 1);
		expect(store.expireReviews()).toBe(false);
		advance(1);
		expect(store.expireReviews()).toBe(true);
		const closed = store.list()[0];
		expect(closed).toMatchObject({
			status: "closed",
			closureKind: "automatic",
			closedAt: informed.storeReviewDeadlineAt,
			version: 2,
		});
		expect(closed.events.at(-1)).toMatchObject({
			kind: "auto_closed",
			actor: "Sistema",
			at: informed.storeReviewDeadlineAt,
		});
		expect(store.expireReviews()).toBe(false);
		expect(store.revision).toBe(3);
	});
	it("uma decisão atrasada vê a expiração e não vira aceite manual", () => {
		const { store, contact, confirm, decision, advance } = setup();
		store.confirmReturn(contact.id, confirm);
		advance(REOPEN_WINDOW_MS + 1);
		expect(() => store.finalize(contact.id, decision(1))).toThrow("mudou");
		expect(store.list()[0].closureKind).toBe("automatic");
		expect(store.reopen(contact.id, decision(2)).contact.status).toBe(
			"pending",
		);
	});
	it.each([
		"manual",
		"automatic",
		"dismissal",
		"legacy",
		"legacy_dismissal",
	])("permite reabrir %s no limite inclusivo e recusa depois", (kind) => {
		const { store, contact, confirm, decision, advance, now } = setup();
		let source = store;
		if (kind === "dismissal") store.dismiss(contact.id, decision(0));
		else if (kind === "legacy" || kind === "legacy_dismissal")
			source = new ContactStore(
				[
					{
						...contact,
						status: kind === "legacy" ? "attended" : "dismissed",
						closedAt: new Date(now()).toISOString(),
						attendedAt:
							kind === "legacy" ? new Date(now()).toISOString() : null,
						courierConfirmedAt: undefined,
						closureKind: undefined,
					},
				],
				Infinity,
				now,
			);
		else {
			store.confirmReturn(contact.id, confirm);
			if (kind === "manual") store.finalize(contact.id, decision(1));
			else {
				advance(REOPEN_WINDOW_MS);
				store.expireReviews();
			}
		}
		const closed = source.list()[0];
		advance(REOPEN_WINDOW_MS);
		expect(canReopen(closed, now())).toBe(true);
		const snapshot = source.handoffSnapshot();
		const tooLate = new ContactStore(
			snapshot.contacts,
			Infinity,
			() => now() + 1,
		);
		expect(() =>
			tooLate.reopen(contact.id, {
				...decision(closed.version, "reopen-boundary"),
				sessionId: tooLate.sessionId,
			}),
		).toThrow("24 horas");
		expect(
			source.reopen(contact.id, {
				...decision(closed.version, "reopen-boundary"),
				sessionId: source.sessionId,
			}).contact.status,
		).toBe("pending");
	});
	it("recupera recibo sem duplicar e bloqueia versões, participantes, payloads e sessões antigos", () => {
		const { store, contact, confirm, decision } = setup();
		const receipt = store.confirmReturn(contact.id, confirm);
		expect(store.confirmReturn(contact.id, confirm)).toEqual(receipt);
		expect(() =>
			store.confirmReturn(contact.id, { ...confirm, operationId: "other-tab" }),
		).toThrow("mudou");
		expect(() =>
			store.confirmReturn(contact.id, { ...confirm, courierId: "outro" }),
		).toThrow("outros dados");
		expect(() =>
			store.finalize(contact.id, { ...decision(1), storeId: "central" }),
		).toThrow("participante");
		store.reopen(contact.id, decision(1));
		const replay = store.confirmReturn(contact.id, confirm);
		expect(replay.eventId).toBe(receipt.eventId);
		expect(replay.contact.status).toBe("pending");
		expect(store.list()[0].events).toHaveLength(4);
		store.reset("empty");
		expect(() => store.confirmReturn(contact.id, confirm)).toThrow(
			"reiniciada",
		);
	});
	it("aguardando Loja bloqueia duplicidade; encerramento automático libera nova referência", () => {
		const { store, contact, confirm, advance } = setup();
		store.confirmReturn(contact.id, confirm);
		expect(() => store.create("esquina", request, "duplicate")).toThrow(
			"aguardando",
		);
		advance(REOPEN_WINDOW_MS);
		expect(store.create("esquina", request, "next").status).toBe("pending");
		expect(store.list().find((c) => c.id === contact.id)?.closureKind).toBe(
			"automatic",
		);
	});
});

it("ancora as 24 horas no mesmo instante registrado, mesmo com relógio avançando entre chamadas", () => {
	let tick = Date.parse("2026-11-17T12:00:00Z");
	const store = new ContactStore([], Infinity, () => tick++);
	const contact = store.create("esquina", request, "create");
	const informed = store.confirmReturn(contact.id, {
		courierId: contact.courierId,
		expectedVersion: 0,
		sessionId: store.sessionId,
		operationId: "confirm",
	}).contact;
	expect(
		Date.parse(informed.storeReviewDeadlineAt ?? "") -
			Date.parse(informed.courierConfirmedAt ?? ""),
	).toBe(REOPEN_WINDOW_MS);
});
