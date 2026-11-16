import { describe, expect, it } from "vitest";
import { ContactStore } from "./store";

describe("Sessão em memória", () => {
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
