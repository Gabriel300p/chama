import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import type { Table } from "@tanstack/react-table";

import { Button } from "../../primitives/Button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../../primitives/ported/select";

export interface PaginationLabels {
	items: string;
	rowsPerPage: string;
	page: (currentPage: number, totalPages: number) => string;
	previous: string;
	next: string;
}

interface PaginationProps<TData> {
	table: Table<TData>;
	totalItems?: number;
	isBusy?: boolean;
	onPageChange?: (page: number) => void;
	onPageSizeChange?: (pageSize: number) => void;
	labels?: PaginationLabels;
	pageSizeOptions?: readonly number[];
}

export function Pagination<TData>({
	table,
	totalItems: serverTotalItems,
	isBusy = false,
	onPageChange,
	onPageSizeChange,
	labels,
	pageSizeOptions = [10, 20, 30, 50],
}: PaginationProps<TData>) {
	const currentPage = table.getState().pagination.pageIndex + 1;
	const totalPages = table.getPageCount();
	const pageSize = table.getState().pagination.pageSize;
	const totalItems =
		serverTotalItems ?? table.getFilteredRowModel().rows.length;

	const getVisiblePages = () => {
		const delta = 2;
		const range: number[] = [];
		const rangeWithDots: (number | "start-gap" | "end-gap")[] = [];
		const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
		const maxVisiblePages = isMobile ? 3 : 5;

		if (totalPages <= maxVisiblePages) {
			for (let page = 1; page <= totalPages; page += 1) {
				range.push(page);
			}
			return range;
		}

		for (
			let page = Math.max(2, currentPage - delta);
			page <= Math.min(totalPages - 1, currentPage + delta);
			page += 1
		) {
			range.push(page);
		}

		if (currentPage - delta > 2) {
			rangeWithDots.push(1, "start-gap");
		} else {
			rangeWithDots.push(1);
		}

		rangeWithDots.push(...range);

		if (currentPage + delta < totalPages - 1) {
			rangeWithDots.push("end-gap", totalPages);
		} else if (totalPages > 1) {
			rangeWithDots.push(totalPages);
		}

		return rangeWithDots;
	};

	return (
		<nav aria-label="Paginação" className="@container/pagination pt-4">
			<div className="flex w-full flex-col justify-between gap-3 @2xl/pagination:flex-row @2xl/pagination:flex-wrap @2xl/pagination:items-center">
				<div className="flex shrink-0 items-center gap-3">
					<p className="whitespace-nowrap text-xs font-medium text-foreground @xl/pagination:text-sm dark:text-foreground">
						{totalItems}{" "}
						<span className="font-normal text-muted-foreground dark:text-muted-foreground">
							{labels?.items ?? ""}
						</span>
					</p>
					<hr className="hidden h-4 border border-border @xl/pagination:block @2xl/pagination:h-6 dark:border-border" />
					<div className="flex items-center space-x-2">
						<p className="hidden whitespace-nowrap text-xs text-muted-foreground @xl/pagination:block @xl/pagination:text-sm dark:text-muted-foreground">
							{labels?.rowsPerPage ?? ""}
						</p>
						<Select
							value={`${pageSize}`}
							onValueChange={(value) => {
								const nextPageSize = Number(value);
								if (onPageSizeChange) {
									onPageSizeChange(nextPageSize);
									return;
								}

								table.setPageSize(nextPageSize);
							}}
						>
							<SelectTrigger
								aria-label={labels?.rowsPerPage || "Registros por página"}
								className="text-xs @xl/pagination:text-sm dark:border-border dark:bg-card dark:text-foreground"
							>
								<SelectValue placeholder={pageSize} />
							</SelectTrigger>
							<SelectContent
								side="top"
								className="dark:border-border dark:bg-card"
							>
								{pageSizeOptions.map((size) => (
									<SelectItem
										key={size}
										value={`${size}`}
										className="dark:data-[state=checked]:bg-primary font-semibold dark:text-foreground dark:data-[state=checked]:text-foreground"
									>
										{size}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
				</div>

				<div className="flex max-w-full shrink-0 flex-col gap-2 @xl/pagination:flex-row @xl/pagination:flex-wrap @xl/pagination:items-center @xl/pagination:gap-4">
					<span className="hidden text-center text-xs font-medium text-muted-foreground @xl/pagination:block @xl/pagination:text-left @xl/pagination:text-sm dark:text-muted-foreground">
						{labels?.page(currentPage, totalPages) ?? ""}
					</span>

					<div className="flex max-w-full flex-wrap items-center justify-center gap-1 @xl/pagination:gap-2">
						<Button
							variant="outline"
							size="sm"
							onClick={() => {
								if (onPageChange) {
									onPageChange(currentPage - 1);
									return;
								}

								table.previousPage();
							}}
							disabled={!table.getCanPreviousPage() || isBusy}
							className="h-11 w-11 p-0 @xl/pagination:h-12 @xl/pagination:w-12 disabled:opacity-30  dark:border-border dark:bg-card dark:text-foreground"
						>
							<CaretLeftIcon className="h-3 w-3 @xl/pagination:h-4 @xl/pagination:w-4" />
							<span className="sr-only">{labels?.previous ?? ""}</span>
						</Button>

						<div className="flex items-center space-x-0.5 @xl/pagination:space-x-1">
							{getVisiblePages().map((page) => {
								if (typeof page === "string") {
									return (
										<span
											key={page}
											className="hidden px-1 text-xs text-muted-foreground @xl/pagination:inline @xl/pagination:px-2 @xl/pagination:text-sm dark:text-muted-foreground"
										>
											...
										</span>
									);
								}

								const isActive = page === currentPage;

								return (
									<Button
										key={page}
										aria-label={`Ir para página ${page}`}
										aria-current={isActive ? "page" : undefined}
										variant={isActive ? "default" : "outline"}
										size="sm"
										onClick={() => {
											if (onPageChange) {
												onPageChange(page);
												return;
											}

											table.setPageIndex(page - 1);
										}}
										disabled={isBusy}
										className={`${page !== 1 && page !== totalPages && !isActive ? "hidden @xl/pagination:inline-flex" : ""} h-11 w-11 p-0 @xl/pagination:h-12 @xl/pagination:w-12 text-xs  @xl/pagination:text-sm ${
											isActive
												? "bg-primary text-primary-foreground transition-opacity duration-300 hover:opacity-80"
												: "text-muted-foreground hover:text-foreground dark:border-border dark:bg-card dark:text-foreground dark:hover:text-foreground"
										}`}
									>
										{page}
									</Button>
								);
							})}
						</div>

						<Button
							variant="outline"
							size="sm"
							onClick={() => {
								if (onPageChange) {
									onPageChange(currentPage + 1);
									return;
								}

								table.nextPage();
							}}
							disabled={!table.getCanNextPage() || isBusy}
							className="h-11 w-11 p-0 @xl/pagination:h-12 @xl/pagination:w-12 disabled:opacity-30  dark:border-border dark:bg-card dark:text-foreground"
						>
							<CaretRightIcon className="h-3 w-3 @xl/pagination:h-4 @xl/pagination:w-4" />
							<span className="sr-only">{labels?.next ?? ""}</span>
						</Button>
					</div>
				</div>
			</div>
		</nav>
	);
}
