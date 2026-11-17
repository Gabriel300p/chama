import { type Contact, Participants } from "@chama/domain";
import { describe, expect, it } from "vitest";
import { RequesterSearchSchema } from "../schemas/search";
import { exportHistory } from "./export";
import { selectHistory } from "./history";

const NOW = new Date("2026-11-16T15:00:00Z");
function makeContact(index: number, patch: Partial<Contact> = {}): Contact {
	return {
		...Participants[0],
		id: String(index),
		storeId: "esquina",
		reference: String(index),
		phone: "11900000001",
		contactName: "Ana",
		message: "Combinar acesso à portaria.",
		status: "pending",
		createdAt: NOW.toISOString(),
		attendedAt: null,
		closureKind: null,
		courierConfirmedAt: null,
		storeReviewDeadlineAt: null,
		version: 0,
		closedAt: null,
		operationSessionId: "00000000-0000-4000-8000-000000000001",
		events: [],
		...patch,
	};
}
describe("Consulta e exportação do histórico", () => {
	it("combina mensagem, situação e período sem alterar a origem", () => {
		const contacts = [
			makeContact(10),
			makeContact(2, { status: "closed" }),
			makeContact(3, { createdAt: "2026-11-01T15:00:00Z" }),
			makeContact(4, { message: "Outro assunto" }),
		];
		const result = selectHistory(
			contacts,
			RequesterSearchSchema.parse({
				search: "PORTARIA",
				status: "pending",
				period: "7d",
			}),
			NOW,
		);
		expect(result.rows.map((row) => row.id)).toEqual(["10"]);
		expect(contacts.map((row) => row.id)).toEqual(["10", "2", "3", "4"]);
	});
	it("usa a virada do dia de São Paulo e limites inclusivos dos períodos", () => {
		const contacts = [
			makeContact(1, { createdAt: "2026-11-16T02:59:59Z" }),
			makeContact(2, { createdAt: "2026-11-16T03:00:00Z" }),
			makeContact(3, { createdAt: "2026-11-10T03:00:00Z" }),
			makeContact(4, { createdAt: "2026-10-18T03:00:00Z" }),
			makeContact(5, { createdAt: "2026-11-17T03:00:00Z" }),
		];
		for (const [period, expected] of [
			["today", ["2"]],
			["7d", ["2", "1", "3"]],
			["30d", ["2", "1", "3", "4"]],
		] as const) {
			expect(
				selectHistory(
					contacts,
					RequesterSearchSchema.parse({ period }),
					NOW,
				).rows.map((row) => row.id),
			).toEqual(expected);
		}
	});
	it("ordena pedidos naturalmente e pagina sobre o resultado completo", () => {
		const contacts = Array.from({ length: 31 }, (_, i) => makeContact(31 - i));
		const search = RequesterSearchSchema.parse({
			sort: "reference",
			direction: "asc",
			pageSize: 10,
			page: 2,
		});
		const result = selectHistory(contacts, search, NOW);
		expect(result.rows).toHaveLength(31);
		expect(result.visible.map((row) => row.reference)).toEqual(
			Array.from({ length: 10 }, (_, i) => String(i + 11)),
		);
		expect(selectHistory(contacts, { ...search, page: 999 }, NOW).page).toBe(4);
	});
	it("recupera valores inválidos da URL e permite ocultar apenas colunas opcionais", () => {
		const search = RequesterSearchSchema.parse({
			sort: "invalid",
			direction: "invalid",
			pageSize: 500,
			page: -1,
			hidden: "reference,status,actions,message,status,unknown",
		});
		expect(search).toMatchObject({
			sort: "createdAt",
			direction: "desc",
			pageSize: 10,
			page: 1,
			hidden: "message,status",
		});
	});
	it("exporta todos os filtrados na ordem atual e somente dados visíveis", () => {
		const contacts = Array.from({ length: 15 }, (_, i) => makeContact(i + 1));
		const result = selectHistory(
			contacts,
			RequesterSearchSchema.parse({ sort: "reference", direction: "asc" }),
			NOW,
		);
		const csv = exportHistory(result.rows, "status,message");
		expect(result.visible).toHaveLength(10);
		expect(csv.split("\r\n")).toHaveLength(17);
		expect(csv.startsWith('\uFEFF"Pedido";"Solicitado em"\r\n"1";')).toBe(true);
		expect(csv).not.toContain("Mensagem");
		expect(csv).not.toContain("Situação");
		expect(csv).not.toContain("Ação");
		expect(csv).not.toContain("11900000001");
	});
});
