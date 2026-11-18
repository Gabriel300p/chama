import { type Contact, volumeSeries } from "@chama/domain";
import { describe, expect, it } from "vitest";
import {
	dashboardEvaluationTime,
	dashboardPeriod,
	dashboardTimeline,
	groupActivity,
	selectActivity,
	selectDashboard,
} from "./dashboard";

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
		version: 0,
		closedAt: attendedAt,
		operationSessionId: "00000000-0000-4000-8000-000000000001",
		attendedAt,
		status: attendedAt ? "closed" : "pending",
		closureKind: attendedAt ? "legacy_attended" : null,
		courierConfirmedAt: attendedAt,
		storeReviewDeadlineAt: null,
		events: [
			{
				id: `${id}-created`,
				kind: "created",
				at: createdAt,
				actor: "Loja da Esquina",
			},
			...(attendedAt
				? [
						{
							id: `${id}-confirmed`,
							kind: "confirmed" as const,
							at: attendedAt,
							actor: "Rafael",
						},
					]
				: []),
		],
	};
}
describe("dashboard operacional", () => {
	it("entrega cards coerentes com o período sem perder atividade de contatos antigos", () => {
		const older = contact(
			"antigo",
			"2026-11-10T03:00:00Z",
			"2026-11-16T04:00:00Z",
		);
		const current = contact("hoje", "2026-11-16T04:30:00Z");
		const secondStore = {
			...contact("outra", "2026-11-16T04:40:00Z"),
			storeId: "central",
			store: "Outra loja",
		};
		const data = [older, current, secondStore];
		const original = structuredClone(data);
		const model = selectDashboard(data, "today", now);
		expect(model.stores).toEqual([
			{ id: "esquina", name: "Loja da Esquina", count: 1, confirmed: 0 },
			{ id: "central", name: "Outra loja", count: 1, confirmed: 0 },
		]);
		expect(model.volume.reduce((sum, point) => sum + point.count, 0)).toBe(
			model.metrics.total,
		);
		expect(model.activity.map((event) => event.contactId)).toEqual([
			"outra",
			"hoje",
			"antigo",
		]);
		expect(data).toEqual(original);
		expect(selectDashboard([], "today", now)).toMatchObject({
			stores: [],
			activity: [],
			metrics: { total: 0, awaitingStore: 0, closed: 0, averageMinutes: null },
		});
	});
	it("mostra somente a última mudança real de cada contato, sem avisos simulados", () => {
		const first = contact("a", "2026-11-16T03:00:00Z", "2026-11-16T04:00:00Z");
		first.events.push({
			id: "notified-event",
			kind: "notified",
			at: "2026-11-16T05:00:00Z",
			actor: "Aviso interno simulado",
		});
		const events = selectActivity(
			[first, contact("b", "2026-11-16T04:30:00Z")],
			"today",
			now,
		);
		expect(events.map((event) => [event.contactId, event.kind])).toEqual([
			["b", "created"],
			["a", "confirmed"],
		]);
	});

	it("agrupa eventos pela data de Brasília, preservando a ordem na virada UTC", () => {
		const data = [
			contact("a", "2026-11-16T02:59:00Z"),
			contact("b", "2026-11-16T03:00:00Z"),
		];
		const groups = groupActivity(selectActivity(data, "7d", now));
		expect(
			groups.map((group) => ({
				day: group.day,
				ids: group.events.map((event) => event.reference),
			})),
		).toEqual([
			{ day: "2026-11-16", ids: ["b"] },
			{ day: "2026-11-15", ids: ["a"] },
		]);
	});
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
			dismissed: 0,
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
			awaitingStore: 0,
			closed: 2,
			attended: 2,
			dismissed: 0,
			pending: 1,
			averageMinutes: 10,
		});
		expect(selectDashboard([], "today", now).metrics).toEqual({
			total: 0,
			awaitingStore: 0,
			closed: 0,
			attended: 0,
			dismissed: 0,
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
		expect(dashboardPeriod("all")).toBe("30d");
		expect(dashboardPeriod(undefined)).toBe("30d");
		expect(dashboardPeriod("today")).toBe("today");
		expect(dashboardPeriod("7d")).toBe("7d");
	});
});

it("memoiza o snapshot entre ticks e reavalia eventos futuros e a virada do dia", () => {
	const data = [
		contact("a", "2026-11-16T02:59:00Z", "2026-11-16T03:00:30Z"),
		contact("b", "2026-11-16T03:00:45Z"),
		contact("c", "2026-11-16T04:00:00Z"),
	];
	const timeline = dashboardTimeline(data);
	for (const period of ["today", "7d", "30d"] as const) {
		for (const stamp of [
			"2026-11-16T02:59:30Z",
			"2026-11-16T03:00:00Z",
			"2026-11-16T03:00:30Z",
			"2026-11-16T03:00:44Z",
			"2026-11-16T03:00:45Z",
			"2026-11-16T04:00:00Z",
			"2026-11-17T03:00:00Z",
		]) {
			const clock = new Date(stamp);
			const evaluation = dashboardEvaluationTime(timeline, period, clock);
			expect(selectDashboard(data, period, new Date(evaluation))).toEqual(
				selectDashboard(data, period, clock),
			);
		}
		expect(
			dashboardEvaluationTime(
				timeline,
				period,
				new Date("2026-11-16T03:01:00Z"),
			),
		).toBe(
			dashboardEvaluationTime(
				timeline,
				period,
				new Date("2026-11-16T03:01:30Z"),
			),
		);
	}
});
it("mantém os três últimos eventos com os mesmos desempates da lista completa", () => {
	const data = ["z", "d", "c", "b", "a"].map((id) =>
		contact(id, "2026-11-16T04:00:00Z", "2026-11-16T04:00:00Z"),
	);
	expect(selectDashboard(data, "today", now).activity).toEqual(
		selectActivity(data, "today", now).slice(0, 3),
	);
	expect(
		selectDashboard(data, "today", now).activity.map((event) => [
			event.contactId,
			event.kind,
		]),
	).toEqual([
		["a", "confirmed"],
		["b", "confirmed"],
		["c", "confirmed"],
	]);
});
