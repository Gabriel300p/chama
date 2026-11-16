import {
	CaretDownIcon,
	CaretUpDownIcon,
	CaretUpIcon,
} from "@phosphor-icons/react";
import type { Column } from "@tanstack/react-table";
import { type ReactNode, useId } from "react";

import { cn } from "../../cn";

type SortDirection = "asc" | "desc";
type SortState = SortDirection | false;

export type TableSortAlignment = "left" | "center" | "right";

export interface TableSortProps<TData, TValue = unknown> {
	column: Column<TData, TValue>;
	children: ReactNode;
	ariaLabel?: string;
	align?: TableSortAlignment;
	className?: string;
	presentation?: "arrows" | "compact";
}

const alignmentClasses: Record<TableSortAlignment, string> = {
	left: "justify-start",
	center: "justify-center",
	right: "justify-end",
};

const sortControlConfig = [
	{
		direction: "asc" as const,
		label: "ASC",
		Icon: CaretUpIcon,
		iconClassName: "-mb-0.5",
	},
	{
		direction: "desc" as const,
		label: "DESC",
		Icon: CaretDownIcon,
	},
];

function getNextSortState(currentSort: SortState): SortState {
	if (currentSort === "asc") {
		return "desc";
	}

	if (currentSort === "desc") {
		return false;
	}

	return "asc";
}

function getSortControlLabel(baseLabel: string | undefined, label: string) {
	return baseLabel ? `${baseLabel} (${label})` : label;
}

export function TableSort<TData, TValue = unknown>({
	column,
	children,
	ariaLabel,
	align = "left",
	className,
	presentation = "arrows",
}: TableSortProps<TData, TValue>) {
	const labelId = useId();
	const canSort = column.getCanSort();
	const sortState = column.getIsSorted() as SortState;
	const SortIcon =
		sortState === "asc"
			? CaretUpIcon
			: sortState === "desc"
				? CaretDownIcon
				: CaretUpDownIcon;

	const applySort = (nextSort: SortState) => {
		if (!canSort) {
			return;
		}

		if (!nextSort || sortState === nextSort) {
			column.clearSorting();
			return;
		}

		column.toggleSorting(nextSort === "desc");
	};

	const handleCycleSort = () => {
		applySort(getNextSortState(sortState));
	};

	return (
		<fieldset
			aria-label={ariaLabel}
			aria-labelledby={ariaLabel ? undefined : labelId}
			className={cn(
				"flex min-w-0 w-full items-center gap-2 border-0 p-0",
				alignmentClasses[align],
				className,
			)}
		>
			<button
				type="button"
				onClick={handleCycleSort}
				disabled={!canSort}
				aria-label={ariaLabel}
				className={cn(
					"focus-visible:ring-primary/70 inline-flex min-w-0 items-center gap-1.5 rounded-sm text-inherit transition-colors outline-none focus-visible:ring-2",
					canSort
						? "cursor-pointer hover:text-foreground"
						: "cursor-default opacity-60",
					presentation === "compact" &&
						"-ml-2 min-h-12 rounded-lg px-2 hover:bg-secondary/70",
				)}
			>
				<span id={labelId} className="truncate select-none">
					{children}
				</span>
				{presentation === "compact" && canSort && (
					<SortIcon
						aria-hidden="true"
						className={`size-3.5 shrink-0 ${sortState ? "text-foreground" : "text-muted-foreground"}`}
					/>
				)}
			</button>

			{presentation === "arrows" && (
				<div className="flex shrink-0 flex-col overflow-hidden rounded-md border border-border/40 bg-secondary">
					{sortControlConfig.map(
						({ direction, label, Icon, iconClassName }) => {
							const isActive = sortState === direction;

							return (
								<button
									key={direction}
									type="button"
									onClick={(event) => {
										event.preventDefault();
										event.stopPropagation();
										applySort(direction);
									}}
									disabled={!canSort}
									aria-pressed={isActive}
									aria-label={getSortControlLabel(ariaLabel, label)}
									className={cn(
										"focus-visible:ring-primary/70 flex items-center justify-center p-0.5 transition-colors outline-none focus-visible:z-10 focus-visible:ring-2",
										direction === "asc" && "border-b border-border/70",
										canSort
											? "cursor-pointer text-muted-foreground hover:text-foreground"
											: "cursor-default text-muted-foreground",
										isActive && "bg-primary/10 text-primary",
									)}
								>
									<Icon
										aria-hidden="true"
										className={cn("h-2.5 w-2.5", iconClassName)}
									/>
								</button>
							);
						},
					)}
				</div>
			)}
		</fieldset>
	);
}
