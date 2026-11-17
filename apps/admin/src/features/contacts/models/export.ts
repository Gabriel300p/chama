import {
	type Contact,
	eventLabel,
	hasReopened,
	hasResponsibilityIssue,
	lastContactResult,
	minutesWaiting,
} from "@chama/domain";
import { type CsvColumn, serializeCsv } from "@chama/ui/composites";
import { dateTime, waitingLabel } from "../../../shared/format";

function exportContacts(rows: Contact[], hidden = "") {
	const columns: CsvColumn<Contact>[] = [
		{
			id: "lastResult",
			label: "Último registro",
			value: (row) => {
				const result = lastContactResult(row);
				return result ? eventLabel(result) : "";
			},
		},
		{
			id: "reopened",
			label: "Teve reabertura",
			value: (row) => (hasReopened(row) ? "Sim" : "Não"),
		},
		{
			id: "responsibility",
			label: "Responsabilidade a conferir",
			value: (row) => (hasResponsibilityIssue(row) ? "Sim" : "Não"),
		},
		{
			id: "history",
			label: "Histórico",
			value: (row) =>
				row.events
					.map(
						(event) =>
							`${dateTime(event.at)} · ${event.actor} · ${eventLabel(event)}${event.comment ? ` · ${event.comment}` : ""}`,
					)
					.join("\n"),
		},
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
				row.status === "pending"
					? "Aguardando retorno"
					: row.status === "dismissed"
						? "Dispensado"
						: "Retorno informado",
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
