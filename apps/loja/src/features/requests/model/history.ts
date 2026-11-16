import { type Contact, inPeriod } from "@chama/domain";
import type { RequesterSearch } from "../schemas/search";

const StatusLabels = {
	pending: "Aguardando retorno",
	attended: "Conversa confirmada",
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
function selectHistory(
	contacts: Contact[],
	search: RequesterSearch,
	now = new Date(),
) {
	const term = search.search.trim().toLocaleLowerCase("pt-BR");
	const rows = contacts
		.filter(
			(contact) =>
				(search.status === "all" || contact.status === search.status) &&
				(search.period === "all" ||
					inPeriod(contact.createdAt, search.period, now)) &&
				(!term ||
					[contact.reference, contact.message].some((value) =>
						value.toLocaleLowerCase("pt-BR").includes(term),
					)),
		)
		.sort((a, b) => {
			const first =
				search.sort === "status" ? StatusLabels[a.status] : a[search.sort];
			const second =
				search.sort === "status" ? StatusLabels[b.status] : b[search.sort];
			const comparison =
				Collator.compare(first, second) * (search.direction === "asc" ? 1 : -1);
			return (
				comparison ||
				b.createdAt.localeCompare(a.createdAt) ||
				a.id.localeCompare(b.id)
			);
		});
	const page = Math.min(
		search.page,
		Math.max(1, Math.ceil(rows.length / search.pageSize)),
	);
	return {
		rows,
		page,
		visible: rows.slice((page - 1) * search.pageSize, page * search.pageSize),
	};
}
function formatRequestedAt(date: string) {
	return new Date(date).toLocaleString("pt-BR", {
		timeZone: "America/Sao_Paulo",
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	});
}
export {
	StatusLabels,
	PeriodLabels,
	HistoryColumns,
	selectHistory,
	formatRequestedAt,
};
