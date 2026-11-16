import type { Contact } from "@chama/domain";
import { describe, expect, it } from "vitest";
import { emptyNotifications, notificationReducer as reduce } from "./model";
import { contact } from "./testContacts";

const now = Date.parse("2026-11-16T13:00:00Z");

const observe = (contacts: Contact[], time = now, threshold = 15) => ({
	type: "observe" as const,
	contacts,
	threshold,
	now: time,
});

describe("notificações do entregador", () => {
	it("descarta avisos anteriores quando a operação compartilhada é reiniciada", () => {
		const first = contact("A");
		let state = reduce(emptyNotifications, observe([first]));
		state = reduce(state, observe([first, contact("B")]));
		state = reduce(state, { type: "flush" });
		expect(state.current).not.toBeNull();
		state = reduce(state, observe([]));
		expect(state.notices).toEqual([]);
		expect(state.observed).toEqual({});
		expect(state.pending).toEqual([]);
		expect(state.current).toBeNull();
		expect(state.phase).toBe("idle");
		const replacement = { ...first, createdAt: new Date(now).toISOString() };
		state = reduce(state, observe([replacement]));
		expect(state.notices).toHaveLength(1);
		expect(state.notices[0].createdAt).toBe(replacement.createdAt);
	});
	it("carrega chegadas e limites vencidos sem replay nem duplicação por snapshots/Strict Mode", () => {
		const contacts = [contact("A", 20), contact("B", 3)];
		const state = reduce(emptyNotifications, observe(contacts));
		expect(state.notices).toHaveLength(3);
		expect(state.pending).toHaveLength(0);
		expect(reduce(state, observe(structuredClone(contacts)))).toBe(state);
		expect(reduce(state, observe(contacts, now + 1000))).toBe(state);
	});
	it("limite cria aviso próprio sem desfazer a leitura da chegada nem duplicar", () => {
		const row = contact("A", 14);
		let state = reduce(emptyNotifications, observe([row]));
		state = reduce(state, { type: "read", id: state.notices[0].id, now });
		const arrival = state.notices[0];
		state = reduce(state, observe([row], now + 60000));
		expect(state.notices[0]).toEqual(arrival);
		expect(state.notices[1]).toMatchObject({
			kind: "attention",
			readAt: null,
			contactId: "A",
			minutes: 15,
		});
		expect(state.pending.map((signal) => signal.kind)).toEqual(["attention"]);
		expect(reduce(state, observe([row], now + 120000))).toBe(state);
		const raised = reduce(state, observe([row], now + 120000, 30));
		const lowered = reduce(raised, observe([row], now + 120000));
		expect(lowered.notices).toHaveLength(2);
		expect(lowered.pending).toHaveLength(1);
		state = reduce(state, {
			type: "read",
			id: state.notices[1].id,
			now: now + 120000,
		});
		expect(state.notices.every((notice) => notice.readAt !== null)).toBe(true);
		expect(row.status).toBe("pending");
	});
	it("mantém o alerta no histórico após confirmação e descarta ambos após reset", () => {
		const row = contact("A", 20);
		let state = reduce(emptyNotifications, observe([row]));
		expect(state.notices.map((notice) => notice.kind)).toEqual([
			"arrival",
			"attention",
		]);
		expect(state.pending).toHaveLength(0);
		state = reduce(
			state,
			observe([
				{ ...row, status: "attended", attendedAt: new Date(now).toISOString() },
			]),
		);
		expect(state.notices).toHaveLength(2);
		state = reduce(state, observe([]));
		expect(state.notices).toHaveLength(0);
	});

	it("agrega chegadas e só pulsa depois da saída do último resumo", () => {
		const first = contact("A"),
			second = contact("B"),
			third = contact("C");
		let state = reduce(emptyNotifications, observe([first]));
		state = reduce(state, observe([first, second, third]));
		state = reduce(state, { type: "flush" });
		expect(state.current?.detail).toBe("2 novos contatos");
		expect(state.notices).toHaveLength(3);
		const id = state.current?.id ?? 0;
		state = reduce(state, { type: "entered", id });
		state = reduce(state, { type: "dismiss", id });
		expect(state.pulseId).toBe(0);
		state = reduce(state, { type: "exited", id });
		expect(state.phase).toBe("pulsing");
		expect(state.pulseId).toBe(1);
		expect(reduce(state, { type: "pulseEnd" }).phase).toBe("idle");
	});
	it("novos sinais não substituem texto em leitura e adiam o pulso", () => {
		const a = contact("A"),
			b = contact("B"),
			c = contact("C");
		let state = reduce(emptyNotifications, observe([a]));
		state = reduce(state, observe([a, b]));
		state = reduce(state, { type: "flush" });
		const batch = state.current;
		state = reduce(state, { type: "entered", id: batch?.id ?? 0 });
		state = reduce(state, observe([a, b, c]));
		expect(state.current).toBe(batch);
		expect(state.pending).toHaveLength(1);
		state = reduce(state, { type: "dismiss", id: batch?.id ?? 0 });
		state = reduce(state, { type: "exited", id: batch?.id ?? 0 });
		expect(state.phase).toBe("idle");
		expect(state.pulseId).toBe(0);
		state = reduce(state, { type: "flush" });
		expect(state.current?.signals[0].contact.id).toBe("C");
	});
	it("aba oculta conserva um resumo e ignora callbacks atrasados", () => {
		const a = contact("A"),
			b = contact("B");
		let state = reduce(emptyNotifications, observe([a]));
		state = reduce(state, observe([a, b]));
		state = reduce(state, { type: "flush" });
		const id = state.current?.id ?? 0;
		state = reduce(state, { type: "suspend" });
		expect(state.phase).toBe("idle");
		expect(state.pending).toHaveLength(1);
		expect(reduce(state, { type: "exited", id })).toBe(state);
		state = reduce(state, { type: "flush" });
		expect(state.current?.signals).toHaveLength(1);
	});
	it("não duplica limite de chegada já atrasada nem notifica um registro histórico novo", () => {
		let state = reduce(emptyNotifications, observe([]));
		const overdue = contact("A", 22),
			history = {
				...contact("H", 30),
				status: "attended" as const,
				attendedAt: new Date(now).toISOString(),
			};
		state = reduce(state, observe([overdue, history]));
		expect(state.notices).toHaveLength(2);
		expect(state.pending.map((signal) => signal.kind)).toEqual(["arrival"]);
	});
});
