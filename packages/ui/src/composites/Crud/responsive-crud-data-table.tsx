import type {
	ColumnDef,
	OnChangeFn,
	RowSelectionState,
	SortingState,
	VisibilityState,
} from "@tanstack/react-table";
import {
	getCoreRowModel,
	getSortedRowModel,
	useReactTable,
} from "@tanstack/react-table";
import * as React from "react";

import { cn } from "../../cn";
import type {
	CrudMobileCardConfig,
	CrudMobileListLabels,
} from "./crud-mobile-list";
import { CrudMobileList } from "./crud-mobile-list";
import { OptimizedTable } from "./optimized-table";
import { Pagination, type PaginationLabels } from "./pagination";

export interface CrudPaginationState {
	limit: number;
	page: number;
	total: number;
	total_pages: number;
}

export interface ResponsiveCrudDataTableProps<TData, TValue> {
	columns: ColumnDef<TData, TValue>[];
	data: TData[];
	desktopClassName?: string;
	enableAnimations?: boolean;
	getIsRowSelectable?: (item: TData) => boolean;
	getRowId: (item: TData) => string;
	isBulkSelectionEnabled?: boolean;
	isFiltering?: boolean;
	manualSorting?: boolean;
	mobileLabels: CrudMobileListLabels;
	onPageChange?: (page: number) => void;
	onPageSizeChange?: (limit: number) => void;
	onRowSelectionChange?: OnChangeFn<RowSelectionState>;
	onSortingChange?: OnChangeFn<SortingState>;
	pagination?: CrudPaginationState;
	paginationLabels: PaginationLabels;
	renderMobileCard: (item: TData) => CrudMobileCardConfig;
	rowSelection?: RowSelectionState;
	sorting?: SortingState;
	columnVisibility?: VisibilityState;
	onColumnVisibilityChange?: OnChangeFn<VisibilityState>;
	pageSizeOptions?: readonly number[];
	caption?: string;
	emptyState?: React.ReactNode;
}

export function ResponsiveCrudDataTable<TData, TValue>({
	columns,
	data,
	desktopClassName,
	enableAnimations,
	getIsRowSelectable,
	getRowId,
	isBulkSelectionEnabled = true,
	isFiltering = false,
	manualSorting = false,
	mobileLabels,
	onPageChange,
	onPageSizeChange,
	onRowSelectionChange,
	onSortingChange,
	pagination,
	paginationLabels,
	renderMobileCard,
	rowSelection: externalRowSelection,
	sorting: externalSorting,
	columnVisibility: externalColumnVisibility,
	onColumnVisibilityChange,
	pageSizeOptions,
	caption,
	emptyState,
}: ResponsiveCrudDataTableProps<TData, TValue>) {
	const [internalColumnVisibility, setColumnVisibility] =
		React.useState<VisibilityState>({});
	const columnVisibility = externalColumnVisibility ?? internalColumnVisibility;
	const [internalRowSelection, setInternalRowSelection] =
		React.useState<RowSelectionState>({});
	const [internalSorting, setInternalSorting] = React.useState<SortingState>(
		[],
	);
	const finalRowSelection = externalRowSelection ?? internalRowSelection;
	const finalSorting = externalSorting ?? internalSorting;
	const finalOnSortingChange = onSortingChange ?? setInternalSorting;
	const finalOnRowSelectionChange =
		onRowSelectionChange ?? setInternalRowSelection;

	const table = useReactTable({
		data,
		columns,
		getRowId,
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
		onColumnVisibilityChange: onColumnVisibilityChange ?? setColumnVisibility,
		onRowSelectionChange: finalOnRowSelectionChange,
		onSortingChange: finalOnSortingChange,
		enableRowSelection: (row) =>
			isBulkSelectionEnabled && (getIsRowSelectable?.(row.original) ?? true),
		autoResetAll: false,
		autoResetPageIndex: false,
		manualPagination: true,
		manualSorting,
		pageCount: pagination?.total_pages ?? -1,
		state: {
			columnVisibility,
			rowSelection: finalRowSelection,
			sorting: finalSorting,
			pagination: {
				pageIndex: (pagination?.page ?? 1) - 1,
				pageSize: pagination?.limit ?? 10,
			},
		},
	});

	const mobileData = table.getRowModel().rows.map((row) => row.original);

	return (
		<div data-slot="responsive-crud-table" className="w-full space-y-4">
			{!data.length && emptyState ? (
				emptyState
			) : (
				<>
					<CrudMobileList
						data={mobileData}
						getIsRowSelectable={getIsRowSelectable}
						getRowId={getRowId}
						isBulkSelectionEnabled={isBulkSelectionEnabled}
						labels={mobileLabels}
						onRowSelectionChange={finalOnRowSelectionChange}
						renderCard={renderMobileCard}
						rowSelection={finalRowSelection}
						totalItems={pagination?.total}
					/>

					<div className={cn("hidden md:block", desktopClassName)}>
						<div className="relative" aria-busy={isFiltering}>
							{isFiltering ? (
								<div
									aria-hidden="true"
									className="pointer-events-none absolute inset-x-4 top-0 z-10 h-0.5 overflow-hidden rounded-full"
								>
									<div className="via-primary/80 h-full w-full animate-pulse bg-gradient-to-r from-transparent to-transparent" />
								</div>
							) : null}

							<div
								className={cn(
									"transition-opacity",
									isFiltering && "opacity-85",
								)}
							>
								<OptimizedTable
									table={table}
									enableAnimations={enableAnimations ?? data.length <= 50}
									caption={caption}
								/>
							</div>
						</div>
					</div>
				</>
			)}
			<Pagination
				table={table}
				totalItems={pagination?.total}
				isBusy={isFiltering}
				onPageChange={onPageChange}
				onPageSizeChange={onPageSizeChange}
				labels={paginationLabels}
				pageSizeOptions={pageSizeOptions}
			/>
		</div>
	);
}
