import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { Pagination } from "../Crud/pagination";

/** Compatibility adapter for existing page/total consumers. */
function DataPagination({
	page,
	pageSize,
	total,
	itemLabel = "registros",
	onPageChange,
	onPageSizeChange,
}: {
	page: number;
	pageSize: number;
	total: number;
	itemLabel?: string;
	onPageChange: (page: number) => void;
	onPageSizeChange: (size: number) => void;
}) {
	const table = useReactTable({
		data: [],
		columns: [],
		getCoreRowModel: getCoreRowModel(),
		manualPagination: true,
		pageCount: Math.max(1, Math.ceil(total / pageSize)),
		state: { pagination: { pageIndex: page - 1, pageSize } },
	});
	return (
		<Pagination
			table={table}
			totalItems={total}
			onPageChange={onPageChange}
			onPageSizeChange={onPageSizeChange}
			pageSizeOptions={[10, 25, 50]}
			labels={{
				items: itemLabel,
				rowsPerPage: `${itemLabel.charAt(0).toUpperCase()}${itemLabel.slice(1)} por página`,
				page: (current, pages) => `${current} de ${pages}`,
				previous: "Página anterior",
				next: "Próxima página",
			}}
		/>
	);
}
export { DataPagination };
