import { type Contact, periodWindow } from "@chama/domain";
import type { RequesterSearch } from "../schemas/search";

const StatusLabels = {
	pending: "Aguardando retorno",
	awaiting_store: "Aguardando Loja",
	closed: "Encerrada",
};
const PeriodLabels = {
	all: "Todos os períodos",
	today: "Hoje",
	"7d": "Últimos 7 dias",
	"30d": "Últimos 30 dias",
};
const HistoryColumns = [
	{ id: "reference", label: "Pedido", required: true },
	{ id: "message", label: "Mensagem" },
	{ id: "status", label: "Situação" },
	{ id: "createdAt", label: "Solicitado em" },
	{ id: "actions", label: "Ação", required: true },
];
const Collator = new Intl.Collator("pt-BR", {
	numeric: true,
	sensitivity: "base",
});
function selectHistoryRows(
	contacts: Contact[],
	query: Pick<
		RequesterSearch,
		"search" | "status" | "period" | "sort" | "direction"
	>,
	now = new Date(),
) {
	const term = query.search.trim().toLocaleLowerCase("pt-BR");
	const range =
		query.period === "all" ? undefined : periodWindow(query.period, now);
	return contacts
		.filter(
			(contact) =>
				(query.status === "all" || contact.status === query.status) &&
				(!range ||
					(Date.parse(contact.createdAt) >= range.start.getTime() &&
						Date.parse(contact.createdAt) <= range.end.getTime())) &&
				(!term ||
					[contact.reference, contact.message].some((value) =>
						value.toLocaleLowerCase("pt-BR").includes(term),
					)),
		)
		.sort((a, b) => {
			const first =
				query.sort === "status" ? StatusLabels[a.status] : a[query.sort];
			const second =
				query.sort === "status" ? StatusLabels[b.status] : b[query.sort];
			const comparison =
				Collator.compare(first, second) * (query.direction === "asc" ? 1 : -1);
			return (
				comparison ||
				b.createdAt.localeCompare(a.createdAt) ||
				a.id.localeCompare(b.id)
			);
		});
}

function paginateHistory(
	rows: Contact[],
	requestedPage: number,
	pageSize: number,
) {
	const page = Math.min(
		requestedPage,
		Math.max(1, Math.ceil(rows.length / pageSize)),
	);
	return {
		rows,
		page,
		visible: rows.slice((page - 1) * pageSize, page * pageSize),
	};
}
function selectHistory(
	contacts: Contact[],
	search: RequesterSearch,
	now = new Date(),
) {
	return paginateHistory(
		selectHistoryRows(contacts, search, now),
		search.page,
		search.pageSize,
	);
}
const RequestedAtFormatter = new Intl.DateTimeFormat("pt-BR", {
	timeZone: "America/Sao_Paulo",
	day: "2-digit",
	month: "2-digit",
	year: "numeric",
	hour: "2-digit",
	minute: "2-digit",
});
function formatRequestedAt(date: string) {
	return RequestedAtFormatter.format(new Date(date));
}
export {
	StatusLabels,
	PeriodLabels,
	HistoryColumns,
	selectHistory,
	selectHistoryRows,
	paginateHistory,
	formatRequestedAt,
};
