import { type Contact, volumeSeries } from "@chama/domain";
import { describe, expect, it } from "vitest";
import { dashboardPeriod, selectActivity, selectDashboard } from "./dashboard";

const now = new Date("2026-11-16T05:00:00Z");
function contact(
	id: string,
	createdAt: string,
	attendedAt: string | null = null,
): Contact {
	return {
		id,
		reference: id,
		storeId: "esquina",
		courierId: "rafael",
		store: "Loja da Esquina",
		courier: "Rafael",
		phone: "11900000001",
		contactName: "Marina",
		message: "Pode ligar?",
		createdAt,
		attendedAt,
		status: attendedAt ? "attended" : "pending",
		events: [
			{ kind: "created", at: createdAt, actor: "Loja da Esquina" },
			...(attendedAt
				? [{ kind: "confirmed" as const, at: attendedAt, actor: "Rafael" }]
				: []),
		],
	};
}
describe("dashboard operacional", () => {
	it("separa indicadores do período de todas as pendências mais antigas", () => {
		const data = [
			contact("hoje", "2026-11-16T04:00:00Z"),
			contact("ontem", "2026-11-15T10:00:00Z"),
			contact("antigo", "2026-10-01T10:00:00Z"),
		];
		const result = selectDashboard(data, "today", now);
		expect(result.metrics).toMatchObject({
			total: 1,
			pending: 1,
			attended: 0,
			averageMinutes: null,
		});
		expect(result.pending.map((item) => item.id)).toEqual([
			"antigo",
			"ontem",
			"hoje",
		]);
		expect(selectDashboard(data, "7d", now).metrics.total).toBe(2);
	});
	it("calcula a média somente das conversas confirmadas e não fabrica valor no vazio", () => {
		const data = [
			contact("a", "2026-11-16T03:00:00Z", "2026-11-16T03:08:00Z"),
			contact("b", "2026-11-16T04:00:00Z", "2026-11-16T04:12:00Z"),
			contact("c", "2026-11-16T04:20:00Z"),
		];
		expect(selectDashboard(data, "today", now).metrics).toEqual({
			total: 3,
			attended: 2,
			pending: 1,
			averageMinutes: 10,
		});
		expect(selectDashboard([], "today", now).metrics).toEqual({
			total: 0,
			attended: 0,
			pending: 0,
			averageMinutes: null,
		});
	});
	it("mantém gráfico e indicadores no mesmo dia de Brasília e inclui horas sem contato", () => {
		const data = [
			contact("ontem", "2026-11-16T02:59:00Z"),
			contact("hoje", "2026-11-16T03:00:00Z"),
		];
		const series = volumeSeries(data, "today", now);
		expect(series.reduce((sum, item) => sum + item.count, 0)).toBe(
			selectDashboard(data, "today", now).metrics.total,
		);
		expect(series.map((item) => item.count)).toEqual([1, 0, 0]);
	});
	it("filtra atividade pela data do evento, inclusive em contato criado antes", () => {
		const data = [contact("a", "2026-11-15T02:00:00Z", "2026-11-16T04:00:00Z")];
		expect(
			selectActivity(data, "today", now).map((event) => event.kind),
		).toEqual(["confirmed"]);
		expect(dashboardPeriod("all")).toBe("today");
	});
});
