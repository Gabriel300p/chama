import { ArrowCounterClockwiseIcon, XIcon } from "@phosphor-icons/react";
import type * as React from "react";

import { cn } from "../../cn";
import { Button } from "../../primitives/Button/Button";
import { Separator } from "../../primitives/ported/separator";

export interface CrudTableFilterChip {
	id: string;
	label: React.ReactNode;
	onRemove: () => void;
	removeLabel?: string;
}

export interface CrudTableFiltersProps {
	actions?: React.ReactNode;
	inlineActions?: boolean;
	children?: React.ReactNode;
	chips?: CrudTableFilterChip[];
	className?: string;
	filtersClassName?: string;
	hasActiveFilters?: boolean;
	onReset?: () => void;
	resetLabel?: React.ReactNode;
	search?: React.ReactNode;
}

export function CrudTableFilters({
	actions,
	inlineActions = false,
	children,
	chips = [],
	className,
	filtersClassName,
	hasActiveFilters = false,
	onReset,
	resetLabel = "Reset",
	search,
}: CrudTableFiltersProps) {
	const shouldRenderReset = hasActiveFilters && onReset;

	return (
		<div className={cn("space-y-3", className)}>
			<div
				className={cn(
					"flex flex-col gap-2 md:flex-row md:flex-wrap md:items-center",
					inlineActions && "flex-row flex-wrap items-center",
				)}
			>
				{search ? (
					<div className={cn("min-w-0 md:w-auto", inlineActions && "w-full")}>
						{search}
					</div>
				) : null}

				{children ? (
					<div
						className={cn(
							"-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0",
							filtersClassName,
							inlineActions && "contents",
						)}
					>
						{children}
					</div>
				) : null}

				{shouldRenderReset && !actions ? (
					<div className="flex items-center gap-2 md:ml-auto">
						<Separator
							orientation="vertical"
							className="hidden h-6 bg-secondary md:block"
						/>
						<Button
							variant="ghost"
							size="sm"
							onClick={onReset}
							className="h-9 px-2 text-sm text-muted-foreground hover:text-foreground"
						>
							<ArrowCounterClockwiseIcon className="text-primary size-3.5" />
							{resetLabel}
						</Button>
					</div>
				) : null}
				{actions ? (
					<div
						className={cn(
							"flex shrink-0 items-center gap-2 self-end md:ml-auto md:self-auto",
							inlineActions && "self-auto",
						)}
					>
						{actions}
					</div>
				) : null}
			</div>

			{chips.length > 0 || (actions && shouldRenderReset) ? (
				<div className="flex flex-wrap gap-2">
					{actions && shouldRenderReset ? (
						<Button
							variant="ghost"
							size="sm"
							onClick={onReset}
							className="h-8 px-2 text-sm text-muted-foreground hover:text-foreground"
						>
							<ArrowCounterClockwiseIcon className="size-3.5" />
							{resetLabel}
						</Button>
					) : null}
					{chips.map((chip) => (
						<Button
							key={chip.id}
							type="button"
							variant="outline"
							size="sm"
							onClick={chip.onRemove}
							aria-label={chip.removeLabel}
							className="h-8 gap-1 rounded-full border-border bg-card/80 px-3 text-foreground hover:bg-secondary"
						>
							<span>{chip.label}</span>
							<XIcon className="size-3.5" />
						</Button>
					))}
				</div>
			) : null}
		</div>
	);
}
