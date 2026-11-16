import type { Contact } from "@chama/domain";
import { type CsvColumn, serializeCsv } from "@chama/ui/composites";
import { formatRequestedAt, StatusLabels } from "./history";

const CsvColumns: CsvColumn<Contact>[] = [
	{ id: "reference", label: "Pedido", value: (row) => row.reference },
	{ id: "message", label: "Mensagem", value: (row) => row.message },
	{ id: "status", label: "Situação", value: (row) => StatusLabels[row.status] },
	{
		id: "createdAt",
		label: "Solicitado em",
		value: (row) => formatRequestedAt(row.createdAt),
	},
];
function exportHistory(rows: Contact[], hidden: string) {
	const hiddenIds = new Set(hidden.split(","));
	return serializeCsv(
		rows,
		CsvColumns.filter((column) => !hiddenIds.has(column.id)),
	);
}
export { exportHistory };
