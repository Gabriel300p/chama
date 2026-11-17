import {
	type ColumnDef,
	getCoreRowModel,
	type HeaderContext,
	useReactTable,
} from "@tanstack/react-table";
import { Button } from "../../primitives/Button/Button";
import { OptimizedTable } from "../Crud/optimized-table";
import type { DataTableProps } from "./types";
import { tableContainer } from "./variants";

/** Compatibility adapter. New screens use the ported ResponsiveCrudDataTable directly. */
function DataTable<T>({
	density = "comfortable",
	visibility,
	columns,
	data,
	sorting,
	onSortingChange,
	getRowId,
	caption,
	renderMobile,
	columnVisibility,
	onColumnVisibilityChange,
}: DataTableProps<T>) {
	const compatibleColumns: ColumnDef<T>[] = columns.map((definition) => {
		const label = definition.header;
		if (typeof label !== "string" || definition.enableSorting === false)
			return definition;
		return {
			...definition,
			id:
				definition.id ??
				("accessorKey" in definition ? String(definition.accessorKey) : label),
			header: ({ column }: HeaderContext<T, unknown>) =>
				column.getCanSort() ? (
					<Button
						type="button"
						variant="ghost"
						onClick={column.getToggleSortingHandler()}
					>
						{label}
					</Button>
				) : (
					label
				),
		};
	});
	const table = useReactTable({
		data,
		columns: compatibleColumns,
		getRowId,
		getCoreRowModel: getCoreRowModel(),
		manualSorting: true,
		manualPagination: true,
		enableSortingRemoval: false,
		enableMultiSort: false,
		state: { sorting, columnVisibility: columnVisibility ?? visibility },
		onSortingChange,
		onColumnVisibilityChange,
	});
	return (
		<>
			<div className={tableContainer({ density })}>
				<OptimizedTable
					table={table}
					caption={caption}
					enableAnimations={false}
				/>
			</div>
			<ul className="md:hidden" aria-label={caption}>
				{data.map((row, index) => (
					<li key={getRowId(row, index)}>{renderMobile(row)}</li>
				))}
			</ul>
		</>
	);
}
export { DataTable };
export type { DataTableProps } from "./types";
