import {
	ColumnVisibility,
	type VisibleColumn,
} from "./ColumnVisibility/ColumnVisibility";
import { ExportCsv } from "./ExportCsv/ExportCsv";

function TableQueryActions({
	columns,
	hidden,
	onHiddenChange,
	onExport,
	disabled = false,
	exportIconOnly = false,
	exportCompact = false,
}: {
	columns: Omit<VisibleColumn, "visible">[];
	hidden: string;
	onHiddenChange: (value: string) => void;
	onExport: () => void;
	disabled?: boolean;
	exportIconOnly?: boolean;
	exportCompact?: boolean;
}) {
	const selected = hidden.split(",");
	return (
		<div className="flex items-center gap-2">
			<ColumnVisibility
				iconOnly
				columns={columns.map((column) => ({
					...column,
					visible: column.required || !selected.includes(column.id),
				}))}
				onChange={(id, visible) =>
					onHiddenChange(
						columns
							.filter(
								(column) =>
									!column.required &&
									(column.id === id ? !visible : selected.includes(column.id)),
							)
							.map((column) => column.id)
							.join(","),
					)
				}
				onReset={() => onHiddenChange("")}
			/>
			<ExportCsv
				disabled={disabled}
				onExport={onExport}
				iconOnly={exportIconOnly}
				compact={exportCompact}
			/>
		</div>
	);
}
export { TableQueryActions };
