import type { Contact } from "@chama/domain";
import { describe, expect, it } from "vitest";
import { DEFAULT_TABLE_PREFERENCES } from "../../../shared/preferences/schema";
import { ContactSearchSchema } from "../schemas/search";
import { selectContacts } from "./contacts";
import { exportContacts } from "./export";

function contact(reference: string, index: number): Contact {
	return {
		id: `contact-${index}`,
		reference,
		storeId: "esquina",
		courierId: "rafael",
		store: "Loja da Esquina",
		courier: "Rafael Oliveira",
		contactName: 'Marina; "Equipe"',
		phone: "11900000011",
		message: "Mensagem não exibida na tabela",
		createdAt: "2026-11-16T15:00:00Z",
		attendedAt: null,
		status: "pending",
		events: [],
	};
}
describe("CSV da consulta do Admin", () => {
	it("exporta o conjunto filtrado e ordenado inteiro, além da página", () => {
		const contacts = Array.from({ length: 26 }, (_, index) =>
			contact(`P${index}`, index),
		);
		const filters = ContactSearchSchema.parse({
			period: "all",
			sort: "reference",
			direction: "asc",
			pageSize: 10,
			page: 2,
		});
		const selected = selectContacts(contacts, filters);
		expect(selected.rows).toHaveLength(10);
		const csv = exportContacts(selected.filtered, DEFAULT_TABLE_PREFERENCES);
		expect(csv.split("\r\n").filter(Boolean)).toHaveLength(27);
		expect(csv.indexOf('"P2"')).toBeLessThan(csv.indexOf('"P10"'));
		expect(csv).not.toContain("Mensagem não exibida");
		expect(csv).not.toContain("contact-0");
	});
	it("respeita colunas ocultas, preserva caracteres e usa o serializador seguro", () => {
		const csv = exportContacts([contact("=2+2", 1)], {
			...DEFAULT_TABLE_PREFERENCES,
			columns: { store: false, courier: false, waiting: false },
		});
		expect(csv.startsWith("\uFEFF")).toBe(true);
		expect(csv).toContain("'=2+2");
		expect(csv).not.toContain("Rafael");
		expect(csv).not.toContain("Loja");
		expect(csv).not.toContain('"Espera"');
		expect(
			exportContacts([contact("Pedido", 1)], DEFAULT_TABLE_PREFERENCES),
		).toContain('Marina; ""Equipe""');
	});
});
