import type {
	CrudMobileListLabels,
	PaginationLabels,
} from "@chama/ui/composites";

const MobileLabels: CrudMobileListLabels = {
	listLabel: "Contatos no histórico",
	collapseAll: "Recolher todos",
	expandAll: "Expandir todos",
	collapseRow: "Recolher detalhes",
	expandRow: "Expandir detalhes",
	deselectAll: "Desmarcar todos",
	selectAll: "Selecionar todos",
	selectRow: "Selecionar contato",
	selectedOfTotal: (selected, total) => `${selected} de ${total} selecionados`,
	totalSummary: (total) => `${total} ${total === 1 ? "contato" : "contatos"}`,
};
const PaginationLabelsPt: PaginationLabels = {
	items: "contatos",
	rowsPerPage: "Contatos por página",
	page: (current, total) => `Página ${current} de ${total}`,
	previous: "Página anterior",
	next: "Próxima página",
};
export { MobileLabels, PaginationLabelsPt };
