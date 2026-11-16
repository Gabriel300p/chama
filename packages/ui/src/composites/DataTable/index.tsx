import {
	ArrowDownIcon,
	ArrowsDownUpIcon,
	ArrowUpIcon,
} from "@phosphor-icons/react";
import {
	flexRender,
	getCoreRowModel,
	useReactTable,
} from "@tanstack/react-table";
import { Styles, tableCell } from "./styles";
import type { DataTableProps } from "./types";

/** Controlled B-Boss table composition; consumers own filtering and pagination. */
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
	const table = useReactTable({
		data,
		columns,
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
			<div className={Styles.desktop}>
				<table className={Styles.table}>
					<caption className="sr-only">{caption}</caption>
					<thead>
						{table.getHeaderGroups().map((group) => (
							<tr key={group.id}>
								{group.headers.map((header) => {
									const direction = header.column.getIsSorted();
									const Icon =
										direction === "asc"
											? ArrowUpIcon
											: direction === "desc"
												? ArrowDownIcon
												: ArrowsDownUpIcon;
									return (
										<th
											key={header.id}
											scope="col"
											aria-sort={
												direction === "asc"
													? "ascending"
													: direction === "desc"
														? "descending"
														: undefined
											}
											className={Styles.header}
										>
											{header.isPlaceholder ? null : header.column.getCanSort() ? (
												<button
													type="button"
													className={Styles.sort}
													onClick={header.column.getToggleSortingHandler()}
												>
													{flexRender(
														header.column.columnDef.header,
														header.getContext(),
													)}
													<Icon className={Styles.icon} aria-hidden="true" />
												</button>
											) : (
												flexRender(
													header.column.columnDef.header,
													header.getContext(),
												)
											)}
										</th>
									);
								})}
							</tr>
						))}
					</thead>
					<tbody>
						{table.getRowModel().rows.map((row) => (
							<tr key={row.id} className={Styles.row}>
								{row.getVisibleCells().map((cell) => (
									<td key={cell.id} className={tableCell({ density })}>
										{flexRender(cell.column.columnDef.cell, cell.getContext())}
									</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
			<ul aria-label={caption} className={Styles.mobile}>
				{data.map((item, index) => (
					<li key={getRowId(item, index)}>{renderMobile(item)}</li>
				))}
			</ul>
		</>
	);
}
export { DataTable };
export type { DataTableProps } from "./types";
