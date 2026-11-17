import { type Contact, minutesWaiting } from "@chama/domain";
import { type CsvColumn, serializeCsv } from "@chama/ui/composites";
import { dateTime, waitingLabel } from "../../../shared/format";

function exportContacts(rows: Contact[], hidden = "") {
	const columns: CsvColumn<Contact>[] = [
		{ id: "reference", label: "Pedido", value: (row) => row.reference },
		{
			id: "createdAt",
			label: "Criado em",
			value: (row) => dateTime(row.createdAt),
		},
		{ id: "store", label: "Loja", value: (row) => row.store },
		{
			id: "contactName",
			label: "Contato da loja",
			value: (row) => row.contactName || "Equipe da loja",
		},
		{ id: "courier", label: "Entregador", value: (row) => row.courier },
		{
			id: "status",
			label: "Situação",
			value: (row) =>
				row.status === "pending" ? "Aguardando retorno" : "Conversa confirmada",
		},
		{
			id: "waiting",
			label: "Espera",
			value: (row) =>
				row.status === "pending" ? waitingLabel(minutesWaiting(row)) : "—",
		},
	];
	return serializeCsv(
		rows,
		columns.filter(
			(column) =>
				!hidden
					.split(",")
					.includes(column.id === "contactName" ? "store" : column.id),
		),
	);
}
export { exportContacts };
