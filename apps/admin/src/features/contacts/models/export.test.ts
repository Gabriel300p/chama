import type { Contact } from "@chama/domain";
import { describe, expect, it } from "vitest";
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
		closureKind: null,
		courierConfirmedAt: null,
		storeReviewDeadlineAt: null,
		status: "pending",
		version: 0,
		closedAt: null,
		operationSessionId: "00000000-0000-4000-8000-000000000001",
		events: [],
	};
}
describe("CSV da consulta do Admin", () => {
	it("busca mensagem e aplica os demais filtros", () => {
		const contacts = [
			contact("P1", 1),
			{ ...contact("P2", 2), storeId: "outra", message: "Portão lateral" },
		];
		expect(
			selectContacts(
				contacts,
				ContactSearchSchema.parse({ period: "all", search: "PORTÃO" }),
			).filtered.map((row) => row.reference),
		).toEqual(["P2"]);
		expect(
			selectContacts(
				contacts,
				ContactSearchSchema.parse({
					period: "all",
					search: "PORTÃO",
					store: "esquina",
				}),
			).total,
		).toBe(0);
	});
	it("respeita colunas ocultas sem permitir ocultar pedido ou detalhes", () => {
		const filters = ContactSearchSchema.parse({
			hidden: "store,courier,reference,details,invalid",
		});
		expect(filters.hidden).toBe("store,courier");
		const csv = exportContacts([contact("P1", 1)], filters.hidden);
		expect(csv).not.toContain("Rafael");
		expect(csv).not.toContain("Marina");
		expect(csv).toContain('"Pedido"');
	});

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
		const csv = exportContacts(selected.filtered);
		expect(csv.split("\r\n").filter(Boolean)).toHaveLength(27);
		expect(csv.indexOf('"P2"')).toBeLessThan(csv.indexOf('"P10"'));
		expect(csv).not.toContain("Mensagem não exibida");
		expect(csv).not.toContain("contact-0");
	});
	it("inclui todas as colunas e preserva caracteres com o serializador seguro", () => {
		const csv = exportContacts([contact("=2+2", 1)]);
		expect(csv.startsWith("\uFEFF")).toBe(true);
		expect(csv).toContain("'=2+2");
		expect(csv).toContain("Rafael");
		expect(csv).toContain("Loja");
		expect(csv).toContain('"Espera"');
		expect(csv).toContain('Marina; ""Equipe""');
	});
});
