import { describe, expect, it } from "vitest";
import {
	contactMetrics,
	contactsInPeriod,
	dayKey,
	periodWindow,
	volumeSeries,
} from "./analytics";
import type { Contact } from "./contracts";

function contact(createdAt: string, attendedAt: string | null = null): Contact {
	return {
		id: createdAt,
		reference: "0",
		storeId: "esquina",
		courierId: "rafael",
		store: "Loja",
		courier: "Rafael",
		phone: "11900000001",
		contactName: "",
		message: "Combinar retorno",
		status: attendedAt ? "closed" : "pending",
		closureKind: attendedAt ? "legacy_attended" : null,
		courierConfirmedAt: attendedAt,
		storeReviewDeadlineAt: null,
		createdAt,
		attendedAt,
		version: 0,
		closedAt: null,
		operationSessionId: "00000000-0000-4000-8000-000000000001",
		events: [],
	};
}
const NOW = new Date("2026-11-15T05:30:00Z");
describe("períodos e indicadores da operação", () => {
	it("Hoje começa à meia-noite em São Paulo, e não em UTC", () => {
		expect(dayKey("2026-11-15T02:59:59Z")).toBe("2026-11-14");
		expect(periodWindow("today", NOW).start.toISOString()).toBe(
			"2026-11-15T03:00:00.000Z",
		);
		const rows = [
			contact("2026-11-15T02:59:59Z"),
			contact("2026-11-15T03:00:00Z"),
			contact("2026-11-15T05:30:01Z"),
		];
		expect(
			contactsInPeriod(rows, "today", NOW).map((c) => c.createdAt),
		).toEqual(["2026-11-15T03:00:00Z"]);
	});
	it("7 e 30 dias incluem o dia atual e respeitam a fronteira inicial", () => {
		expect(periodWindow("7d", NOW).start.toISOString()).toBe(
			"2026-11-09T03:00:00.000Z",
		);
		expect(periodWindow("30d", NOW).start.toISOString()).toBe(
			"2026-10-17T03:00:00.000Z",
		);
		expect(
			contactsInPeriod(
				[contact("2026-11-09T02:59:59Z"), contact("2026-11-09T03:00:00Z")],
				"7d",
				NOW,
			),
		).toHaveLength(1);
	});
	it("média exclui pendentes e confirmações sem horário", () => {
		const missing = {
			...contact("2026-11-15T03:00:00Z"),
			status: "closed" as const,
		};
		const result = contactMetrics([
			contact("2026-11-15T03:00:00Z"),
			contact("2026-11-15T03:00:00Z", "2026-11-15T03:10:00Z"),
			contact("2026-11-15T03:00:00Z", "2026-11-15T03:20:00Z"),
			missing,
		]);
		expect(result).toEqual({
			total: 4,
			pending: 1,
			attended: 2,
			awaitingStore: 0,
			closed: 3,
			dismissed: 0,
			averageMinutes: 15,
		});
		expect(contactMetrics([])).toEqual({
			total: 0,
			awaitingStore: 0,
			closed: 0,
			pending: 0,
			attended: 0,
			dismissed: 0,
			averageMinutes: null,
		});
	});
	it("zero minuto é uma média válida, distinta de ausência de dados", () => {
		expect(
			contactMetrics([contact("2026-11-15T03:00:00Z", "2026-11-15T03:00:00Z")])
				.averageMinutes,
		).toBe(0);
	});
	it("série horária mantém intervalos vazios e exclui registros de ontem e futuros", () => {
		const series = volumeSeries(
			[
				contact("2026-11-15T03:10:00Z"),
				contact("2026-11-15T05:00:00Z"),
				contact("2026-11-15T02:59:59Z"),
				contact("2026-11-15T07:00:00Z"),
			],
			"today",
			NOW,
		);
		expect(series.map((s) => [s.label, s.count])).toEqual([
			["00h", 1],
			["01h", 0],
			["02h", 1],
		]);
	});
	it("série diária possui a mesma soma que o conjunto filtrado", () => {
		const rows = [
			contact("2026-11-10T02:59:59Z"),
			contact("2026-11-15T03:00:00Z"),
		];
		const series = volumeSeries(rows, "7d", NOW);
		expect(series).toHaveLength(7);
		expect(series[0]).toEqual({ key: "2026-11-09", label: "09/11", count: 1 });
		expect(series.reduce((sum, item) => sum + item.count, 0)).toBe(
			contactsInPeriod(rows, "7d", NOW).length,
		);
	});
});
