import type { Table as TableType } from "@tanstack/react-table";
import { flexRender } from "@tanstack/react-table";

import { AnimatedBox } from "../../animations/motion";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "../../primitives/ported/table";
import { AnimatedTableRow } from "./animated-table-row";

interface OptimizedTableProps<TData> {
	table: TableType<TData>;
	enableAnimations?: boolean;
	caption?: string;
}

export function OptimizedTable<TData>({
	table,
	enableAnimations = true,
	caption,
}: OptimizedTableProps<TData>) {
	const { rows } = table.getRowModel();

	return (
		<AnimatedBox
			data-slot="optimized-table"
			variant="fadeIn"
			initial={enableAnimations ? "hidden" : false}
			className="rounded-lg"
		>
			<Table>
				{caption && <caption className="sr-only">{caption}</caption>}
				<TableHeader>
					{table.getHeaderGroups().map((headerGroup) => (
						<TableRow key={headerGroup.id}>
							{headerGroup.headers
								.filter((header) => header.column.getIsVisible())
								.map((header) => (
									<TableHead
										key={header.id}
										scope="col"
										aria-label={
											header.column.columnDef.meta &&
											"label" in header.column.columnDef.meta &&
											typeof header.column.columnDef.meta.label === "string"
												? header.column.columnDef.meta.label
												: undefined
										}
										aria-sort={
											header.column.getIsSorted() === "asc"
												? "ascending"
												: header.column.getIsSorted() === "desc"
													? "descending"
													: undefined
										}
									>
										{header.isPlaceholder
											? null
											: flexRender(
													header.column.columnDef.header,
													header.getContext(),
												)}
									</TableHead>
								))}
						</TableRow>
					))}
				</TableHeader>
				<TableBody>
					{rows.length ? (
						rows.map((row, index) => {
							const RowComponent = enableAnimations
								? AnimatedTableRow
								: TableRow;

							return (
								<RowComponent
									key={row.id}
									index={index}
									data-state={row.getIsSelected() && "selected"}
									className="border-b border-border/50 transition-colors hover:bg-secondary/30 data-[state=selected]:bg-secondary/50"
								>
									{row
										.getVisibleCells()
										.filter((cell) => cell.column.getIsVisible())
										.map((cell) => (
											<TableCell key={cell.id}>
												{flexRender(
													cell.column.columnDef.cell,
													cell.getContext(),
												)}
											</TableCell>
										))}
								</RowComponent>
							);
						})
					) : (
						<TableRow>
							<TableCell
								colSpan={table.getAllColumns().length}
								className="h-24 text-center"
							>
								Nenhum resultado encontrado.
							</TableCell>
						</TableRow>
					)}
				</TableBody>
			</Table>
		</AnimatedBox>
	);
}
