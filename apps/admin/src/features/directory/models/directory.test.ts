import { type Contact, Participants } from "@chama/domain";
import { describe, expect, it } from "vitest";
import { DirectorySearchSchema } from "../schemas/search";
import { selectDirectory } from "./directory";
import { exportDirectory } from "./export";

const now = new Date("2026-11-16T17:00:00Z");
function contact(
	id: string,
	storeId = "esquina",
	createdAt = "2026-11-16T03:00:00Z",
): Contact {
	return {
		id,
		storeId,
		courierId: "rafael",
		reference: id,
		store: "Loja da Esquina",
		courier: "Rafael Oliveira",
		phone: "11900000001",
		contactName: "Marina",
		message: "Pode ligar?",
		status: "pending",
		createdAt,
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
const filters = DirectorySearchSchema.parse({});
describe("cadastros de consulta", () => {
	it("mantém todos os cadastros sem contatos e sem inventar disponibilidade", () => {
		const result = selectDirectory(
			Participants,
			[],
			undefined,
			"stores",
			filters,
			now,
		);
		expect(result.all.map((item) => item.id).sort()).toEqual(
			Participants.map((item) => item.id).sort(),
		);
		expect(result.metrics.total).toBe(0);
		expect(result.all[0].availability).toBeUndefined();
		expect(
			selectDirectory(
				Participants,
				[],
				undefined,
				"stores",
				{ ...filters, availability: "available" },
				now,
			).all,
		).toHaveLength(0);
	});
	it("filtra pelo ID exato e respeita a data de criação em Brasília", () => {
		const result = selectDirectory(
			Participants,
			[
				contact("ontem", "esquina", "2026-11-16T02:59:00Z"),
				contact("hoje"),
				contact("outra", "central"),
			],
			undefined,
			"stores",
			{ ...filters, store: "esquina" },
			now,
		);
		expect(result.all.map((row) => row.id)).toEqual(["esquina"]);
		expect(result.metrics.total).toBe(1);
		expect(
			selectDirectory(
				Participants,
				[],
				undefined,
				"stores",
				{ ...filters, store: "inexistente" },
				now,
			).all,
		).toHaveLength(0);
	});
	it("agrupa entregador uma vez quando ele atende mais de uma loja", () => {
		const participants = [
			Participants[0],
			{ ...Participants[0], id: "nova", store: "Outra loja" },
		];
		const result = selectDirectory(
			participants,
			[contact("a"), contact("b", "nova")],
			undefined,
			"couriers",
			filters,
			now,
		);
		expect(result.all).toHaveLength(1);
		expect(result.all[0].related).toHaveLength(2);
		expect(result.metrics.total).toBe(2);
	});
	it("busca telefone formatado, aplica pausas e limita a página", () => {
		const settings = {
			attentionMinutes: 15,
			stores: [
				{ storeId: "esquina", paused: true, reason: "Inventário" },
				{ storeId: "central", paused: false, reason: null },
			],
		};
		const result = selectDirectory(
			Participants,
			[],
			settings,
			"stores",
			{
				...filters,
				search: "(11) 90000-0001",
				availability: "paused",
				page: 100,
			},
			now,
		);
		expect(result.page).toBe(1);
		expect(result.all.map((row) => row.id)).toEqual(["esquina"]);
		expect(result.all[0].availability?.reason).toBe("Inventário");
	});
	it("exporta somente colunas visíveis e protege conteúdo de planilha", () => {
		const rows = selectDirectory(
			[{ ...Participants[0], store: "=2+2" }],
			[],
			undefined,
			"stores",
			filters,
			now,
		).all;
		const csv = exportDirectory(rows, "stores", "phone,related,name");
		expect(csv).toContain("'=2+2");
		expect(csv).not.toContain("Telefone cadastrado");
		expect(csv).not.toContain("Rafael");
	});
});
