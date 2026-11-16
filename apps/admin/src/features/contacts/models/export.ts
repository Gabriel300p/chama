import { type Contact, minutesWaiting } from "@chama/domain";
import { type CsvColumn, serializeCsv } from "@chama/ui/composites";
import { dateTime, waitingLabel } from "../../../shared/format";
import type { TablePreferences } from "../../../shared/preferences/schema";

function exportContacts(rows: Contact[], preferences: TablePreferences) {
	const columns: CsvColumn<Contact>[] = [
		{ id: "reference", label: "Pedido", value: (row) => row.reference },
		{
			id: "createdAt",
			label: "Criado em",
			value: (row) => dateTime(row.createdAt),
		},
		...(preferences.columns.store
			? [
					{ id: "store", label: "Loja", value: (row: Contact) => row.store },
					{
						id: "contactName",
						label: "Contato da loja",
						value: (row: Contact) => row.contactName || "Equipe da loja",
					},
				]
			: []),
		...(preferences.columns.courier
			? [
					{
						id: "courier",
						label: "Entregador",
						value: (row: Contact) => row.courier,
					},
				]
			: []),
		{
			id: "status",
			label: "Situação",
			value: (row) =>
				row.status === "pending" ? "Aguardando retorno" : "Conversa confirmada",
		},
		...(preferences.columns.waiting
			? [
					{
						id: "waiting",
						label: "Espera",
						value: (row: Contact) =>
							row.status === "pending"
								? waitingLabel(minutesWaiting(row))
								: "—",
					},
				]
			: []),
	];
	return serializeCsv(rows, columns);
}
export { exportContacts };
