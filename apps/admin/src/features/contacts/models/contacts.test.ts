import type { Contact } from "@chama/domain";
import { describe, expect, it } from "vitest";
import { ContactSearchSchema } from "../schemas/search";
import { resetContactFilters, selectContacts } from "./contacts";

const now = new Date("2026-11-16T05:00:00Z");
function contact(id: string, overrides: Partial<Contact> = {}): Contact {
	return {
		id,
		reference: id,
		storeId: "esquina",
		courierId: "rafael",
		store: "Loja da Esquina",
		courier: "Rafael Oliveira",
		phone: "11900000001",
		contactName: "Marina",
		message: "Pode ligar?",
		status: "pending",
		createdAt: "2026-11-16T04:00:00Z",
		attendedAt: null,
		closureKind: null,
		courierConfirmedAt: null,
		storeReviewDeadlineAt: null,
		version: 0,
		closedAt: null,
		operationSessionId: "00000000-0000-4000-8000-000000000001",
		events: [],
		...overrides,
	};
}
const contacts = [
	contact("1042"),
	contact("1043", { status: "closed", attendedAt: "2026-11-16T04:08:00Z" }),
	contact("antigo", { createdAt: "2026-10-01T10:00:00Z" }),
	contact("central", { storeId: "central", courierId: "luana" }),
];
describe("consulta de contatos", () => {
	it("combina referência, status, loja e entregador sem alterar a origem", () => {
		const filters = ContactSearchSchema.parse({
			period: "all",
			search: " 1042 ",
			status: "pending",
			store: "esquina",
			courier: "rafael",
		});
		expect(
			selectContacts(contacts, filters, now).rows.map((item) => item.id),
		).toEqual(["1042"]);
		expect(
			selectContacts(contacts, { ...filters, courier: "luana" }, now).total,
		).toBe(0);
		expect(contacts.map((item) => item.id)).toEqual([
			"1042",
			"1043",
			"antigo",
			"central",
		]);
	});
	it("inclui pendências antigas em Todos e respeita o início do dia em Brasília", () => {
		const filters = ContactSearchSchema.parse({ period: "today" });
		const data = [
			...contacts,
			contact("ontem", { createdAt: "2026-11-16T02:59:00Z" }),
			contact("hoje", { createdAt: "2026-11-16T03:00:00Z" }),
		];
		expect(
			selectContacts(data, filters, now).rows.map((item) => item.id),
		).not.toContain("ontem");
		expect(
			selectContacts(data, filters, now).rows.map((item) => item.id),
		).toContain("hoje");
		expect(selectContacts(data, { ...filters, period: "all" }, now).total).toBe(
			6,
		);
	});
	it("ordena antes de paginar e limita uma página fora do conjunto", () => {
		const data = Array.from({ length: 28 }, (_, index) =>
			contact(String(index + 1)),
		);
		const filters = ContactSearchSchema.parse({
			period: "all",
			sort: "reference",
			direction: "asc",
			page: 2,
		});
		expect(
			selectContacts(data, filters, now).rows.map((item) => item.reference),
		).toEqual(Array.from({ length: 10 }, (_, index) => String(index + 11)));
		expect(
			selectContacts(data, { ...filters, pageSize: 25 }, now).rows,
		).toHaveLength(3);
		expect(selectContacts(data, { ...filters, page: 999 }, now).page).toBe(3);
		expect(selectContacts([], filters, now)).toMatchObject({
			page: 1,
			total: 0,
			rows: [],
		});
	});
	it("ordena espera com pendências longas primeiro e atendidos sem espera", () => {
		const filters = ContactSearchSchema.parse({
			period: "all",
			sort: "waiting",
			direction: "desc",
		});
		const result = selectContacts(contacts, filters, now);
		expect(result.rows[0].id).toBe("antigo");
		expect(result.rows.at(-1)?.id).toBe("1043");
	});
	it("limpa filtros preservando período, ordenação e tamanho da página", () => {
		const filters = ContactSearchSchema.parse({
			period: "30d",
			pageSize: 25,
			status: "pending",
			search: "1042",
			store: "esquina",
			courier: "rafael",
			page: 2,
			sort: "reference",
		});
		expect(resetContactFilters(filters)).toEqual({
			...filters,
			status: "all",
			search: "",
			store: "all",
			courier: "all",
			page: 1,
		});
	});
	it("recupera parâmetros inválidos de links externos", () => {
		expect(
			ContactSearchSchema.parse({
				page: "-2",
				pageSize: "500",
				sort: "sql",
				direction: "back",
				period: "year",
			}),
		).toMatchObject({
			page: 1,
			pageSize: 10,
			sort: "createdAt",
			direction: "desc",
			period: "today",
		});
	});
});
it("filtra o histórico de reabertura mesmo depois de outra finalização", () => {
	const reopened = contact("reopened", {
		status: "closed",
		closureKind: "store_dismissed",
		events: [
			{
				id: "reopen-event",
				kind: "reopened",
				reason: "not_received",
				actor: "Z Deli",
				at: now.toISOString(),
			},
			{
				id: "dismiss-event",
				kind: "return_recorded",
				outcome: "no_longer_needed",
				actor: "Gabriel",
				at: now.toISOString(),
			},
		],
	});
	const rows = selectContacts(
		[...contacts, reopened],
		ContactSearchSchema.parse({
			period: "all",
			reopened: "yes",
			status: "closed",
			closureKind: "store_dismissed",
		}),
		now,
	).rows;
	expect(rows).toEqual([reopened]);
});

it("trata Reaberta como situação atual e preserva o estado depois de um novo retorno", () => {
	const events: Contact["events"] = [
		{
			id: "reopened-event",
			kind: "reopened",
			reason: "not_received",
			actor: "Z Deli",
			at: now.toISOString(),
		},
	];
	const data = [
		contact("pending"),
		contact("reopened", { events }),
		contact("closed", { status: "closed", events }),
		contact("review", { status: "awaiting_store", events }),
	];
	const filters = ContactSearchSchema.parse({
		period: "all",
		status: "reopened",
	});
	expect(selectContacts(data, filters, now).rows.map((c) => c.id)).toEqual([
		"reopened",
	]);
	expect(
		selectContacts(data, { ...filters, status: "pending" }, now)
			.rows.map((c) => c.id)
			.sort(),
	).toEqual(["pending", "reopened"]);
	expect(
		selectContacts(
			data,
			{ ...filters, status: "all", sort: "status", direction: "asc" },
			now,
		).rows.map((c) => c.id),
	).toEqual(["review", "pending", "closed", "reopened"]);
});
