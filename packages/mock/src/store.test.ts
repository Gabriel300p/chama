import {
	contactSchema,
	hasReopened,
	Participants,
	requestSchema,
} from "@chama/domain";
import { describe, expect, it, vi } from "vitest";
import { ContactStore } from "./store";

describe("Sessão em memória", () => {
	it("restaura sessenta exemplos com volumes, lojas e desfechos variados sem pendências", () => {
		const store = new ContactStore([]);
		store.reset("examples");
		const contacts = store.list();
		expect(contacts).toHaveLength(60);
		expect(new Set(contacts.map((contact) => contact.id)).size).toBe(60);
		expect(new Set(contacts.map((contact) => contact.reference)).size).toBe(60);
		expect(new Set(contacts.map((contact) => contact.store))).toEqual(
			new Set(["Z Deli", "Holy Burger", "Osnir Hamburger"]),
		);
		expect(
			new Set(
				contacts.map(
					(contact) =>
						(Date.parse(contact.attendedAt ?? "") -
							Date.parse(contact.createdAt)) /
						60000,
				),
			).size,
		).toBeGreaterThan(1);
		expect(
			Date.now() -
				Math.min(...contacts.map((contact) => Date.parse(contact.createdAt))),
		).toBeGreaterThan(13 * 86400000);
		const days = new Map<string, number>();
		for (const contact of contacts) {
			const age = String(
				Math.floor((Date.now() - Date.parse(contact.createdAt)) / 86400000),
			);
			days.set(age, (days.get(age) ?? 0) + 1);
			expect(Date.parse(contact.closedAt ?? "")).toBeLessThanOrEqual(
				Date.now(),
			);
			expect(
				contact.events.every(
					(event, index) =>
						index === 0 || event.at >= contact.events[index - 1].at,
				),
			).toBe(true);
		}
		expect(days.size).toBe(14);
		expect(new Set(days.values()).size).toBeGreaterThan(4);
		expect(new Set(contacts.map((contact) => contact.closureKind))).toEqual(
			new Set([
				"store_confirmed",
				"store_dismissed",
				"automatic",
				"legacy_attended",
			]),
		);
		expect(contacts.some(hasReopened)).toBe(true);
		expect(
			new Set(
				Participants.map(
					(pair) =>
						contacts.filter((contact) => contact.storeId === pair.id).length,
				),
			).size,
		).toBe(3);
		for (const pair of Participants) {
			const rows = contacts.filter((contact) => contact.storeId === pair.id);
			expect(rows.length).toBeGreaterThan(10);
			expect(rows.length).toBeLessThan(30);
			expect(rows.every((contact) => contact.status === "closed")).toBe(true);
			for (const contact of rows) {
				expect(contact).toMatchObject({
					courierId: pair.courierId,
					courier: pair.courier,
					store: pair.store,
					phone: pair.phone,
				});
				expect(requestSchema.safeParse(contact).success).toBe(true);
				expect(Date.parse(contact.createdAt)).toBeLessThanOrEqual(Date.now());
				if (contact.attendedAt) {
					expect(Date.parse(contact.attendedAt)).toBeGreaterThan(
						Date.parse(contact.createdAt),
					);
					expect(Date.parse(contact.attendedAt)).toBeLessThanOrEqual(
						Date.now(),
					);
					expect(contactSchema.safeParse(contact).success).toBe(true);
				} else expect(contact.events.at(-1)?.kind).toBe("store_dismissed");
			}
		}
		expect(
			contacts.filter((contact) => contact.courierId === "rafael"),
		).toHaveLength(60);
		expect(
			contacts.filter((contact) => contact.courierId === "lucas"),
		).toHaveLength(0);
	});
	it("renova horários, remove testes anteriores e restaura a operação", () => {
		const clock = vi
			.spyOn(Date, "now")
			.mockReturnValue(Date.parse("2026-11-16T18:00:00Z"));
		try {
			const store = new ContactStore();
			const previous = store.list();
			store.create(
				"esquina",
				{
					reference: "TESTE",
					contactName: "Carla",
					phone: "11900000004",
					message: "Confirmar o acesso.",
				},
				"test-create",
			);
			store.settings.setAvailability({
				storeId: "central",
				paused: true,
				reason: "Teste",
			});
			store.settings.setAttentionMinutes(30);
			clock.mockReturnValue(Date.now() + 3600000);
			store.reset("examples");
			expect(store.list()).toHaveLength(60);
			expect(
				store.list().some((contact) => contact.reference === "TESTE"),
			).toBe(false);
			expect(
				Date.parse(store.list()[0].createdAt) -
					Date.parse(previous[0].createdAt),
			).toBe(3600000);
			expect(store.settings.read().attentionMinutes).toBe(15);
			expect(store.settings.read().stores).toHaveLength(3);
			expect(
				store.settings
					.read()
					.stores.every((item) => !item.paused && item.reason === null),
			).toBe(true);
			store.reset("empty");
			expect(store.list()).toEqual([]);
			expect(store.settings.read().stores).toHaveLength(3);
		} finally {
			clock.mockRestore();
		}
	});
	it("rejeita lojas retiradas e confirmação por entregador sem vínculo", () => {
		const store = new ContactStore();
		for (const storeId of ["buzina", "patties"]) {
			expect(() =>
				store.create(
					storeId,
					{
						reference: "NOVO",
						contactName: "Ana",
						phone: "11900000001",
						message: "Confirmar o acesso.",
					},
					storeId,
				),
			).toThrow("Loja não encontrada");
		}
		const contact = store.create(
			"esquina",
			{
				reference: "NOVO",
				contactName: "Ana",
				phone: "11900000001",
				message: "Confirmar o acesso.",
			},
			"test-confirm",
		);
		expect(contact.status).toBe("pending");
		expect(() =>
			store.confirmReturn(contact.id, {
				courierId: "lucas",

				expectedVersion: contact.version,
				sessionId: store.sessionId,
				operationId: "invalid",
			}),
		).toThrow();
		expect(
			store.confirmReturn(contact.id, {
				courierId: "rafael",

				expectedVersion: contact.version,
				sessionId: store.sessionId,
				operationId: "valid",
			}).contact.status,
		).toBe("awaiting_store");
	});
	it("reinicia contatos e operações e preserva cópias de leitura", () => {
		const store = new ContactStore([]);
		const initial = store.sessionId;
		const data = {
			reference: "1",
			contactName: "Ana",
			phone: "11900000001",
			message: "Combinar acesso",
		};
		store.create("esquina", data, "one");
		const snapshot = store.list();
		snapshot[0].message = "alterado";
		expect(store.list()[0].message).toBe(data.message);
		store.reset("empty");
		expect(store.sessionId).not.toBe(initial);
		expect(store.list()).toEqual([]);
		store.create("central", data, "one");
		expect(store.list()[0].storeId).toBe("central");
	});
});
