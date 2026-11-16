import { serializeCsv } from "@chama/ui/composites";
import {
	type DirectoryKind,
	type DirectoryRow,
	directoryColumns,
} from "./directory";

function exportDirectory(
	rows: DirectoryRow[],
	kind: DirectoryKind,
	hidden: string,
) {
	const columns = directoryColumns(kind).filter(
		(column) => column.required || !hidden.split(",").includes(column.id),
	);
	return serializeCsv(
		rows,
		columns.map((column) => ({
			id: column.id,
			label: column.label,
			value: (row: DirectoryRow) => {
				if (column.id === "related")
					return row.related.map((item) => item.name).join(", ");
				if (column.id === "availability") {
					if (!row.availability) return "Não informada";
					return row.availability.paused
						? `Pausada${row.availability.reason ? `: ${row.availability.reason}` : ""}`
						: "Disponível";
				}
				return String(row[column.id]);
			},
		})),
	);
}
export { exportDirectory };
