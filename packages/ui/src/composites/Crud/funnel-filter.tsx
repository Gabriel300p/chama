import type { Column } from "@tanstack/react-table";
import type { ReactNode } from "react";
import { useCallback, useMemo } from "react";
import { cn } from "../../cn";

import { Button } from "../../primitives/Button/Button";
import { Badge, BadgeWithoutDot } from "../../primitives/ported/badge";
import { Checkbox } from "../../primitives/ported/checkbox";
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandSeparator,
} from "../../primitives/ported/command";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "../../primitives/ported/popover";
import { Separator } from "../../primitives/ported/separator";

export interface FilterOption {
	label: string;
	value: string | boolean;
	icon?: ReactNode;
	count?: number;
	isBooleanFilter?: boolean;
}

export interface FunnelFilterProps<TData = unknown, TValue = unknown> {
	className?: string;
	contentClassName?: string;
	column?: Column<TData, TValue>;
	title?: string;
	options: FilterOption[];
	icon?: ReactNode;
	placeholder?: string;
	emptyLabel?: string;
	clearLabel?: string;
	selectedCountLabel?: (count: number) => string;
	searchValue?: string;
	onSearchChange?: (value: string) => void;
	isLoading?: boolean;
	loadingLabel?: string;
	minSearchLength?: number;
	value?: (string | boolean)[];
	onChange?: (values: (string | boolean)[]) => void;
	selectionMode?: "single" | "multiple";
}

export function FunnelFilter<TData = unknown, TValue = unknown>({
	className,
	contentClassName,
	column,
	title,
	options,
	icon,
	placeholder,
	emptyLabel = "No results found",
	clearLabel = "Clear filter",
	selectedCountLabel,
	searchValue,
	onSearchChange,
	isLoading = false,
	loadingLabel = "Loading...",
	minSearchLength,
	value: externalValue,
	onChange: externalOnChange,
	selectionMode,
}: FunnelFilterProps<TData, TValue>) {
	const facets = column?.getFacetedUniqueValues();
	const columnFilterValue = column?.getFilterValue();

	const selectedValues = useMemo(() => {
		if (externalValue !== undefined) {
			return new Set(externalValue);
		}

		if (Array.isArray(columnFilterValue)) {
			return new Set(columnFilterValue as (string | boolean)[]);
		}

		if (columnFilterValue !== undefined) {
			return new Set([columnFilterValue] as (string | boolean)[]);
		}

		return new Set<string | boolean>();
	}, [columnFilterValue, externalValue]);

	const isBooleanFilter = options.some((option) => option.isBooleanFilter);
	const resolvedSelectionMode =
		selectionMode ?? (isBooleanFilter ? "single" : "multiple");

	const handleOptionSelect = useCallback(
		(option: FilterOption) => {
			if (resolvedSelectionMode === "single") {
				const isSelected = selectedValues.has(option.value);

				if (externalOnChange) {
					externalOnChange(isSelected ? [] : [option.value]);
				} else {
					column?.setFilterValue(isSelected ? undefined : option.value);
				}
				return;
			}

			const newSelectedValues = new Set(selectedValues);
			const isSelected = selectedValues.has(option.value);

			if (isSelected) {
				newSelectedValues.delete(option.value);
			} else {
				newSelectedValues.add(option.value);
			}

			const filterValues = Array.from(newSelectedValues);

			if (externalOnChange) {
				externalOnChange(filterValues);
			} else {
				column?.setFilterValue(filterValues.length ? filterValues : undefined);
			}
		},
		[column, externalOnChange, resolvedSelectionMode, selectedValues],
	);

	const handleClearFilter = useCallback(() => {
		if (externalOnChange) {
			externalOnChange([]);
		} else {
			column?.setFilterValue(undefined);
		}
	}, [column, externalOnChange]);

	const selectedOptions = options.filter((option) =>
		selectedValues.has(option.value),
	);
	const shouldFilterLocally =
		onSearchChange && minSearchLength !== undefined ? false : undefined;

	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button
					data-slot="funnel-filter"
					variant="secondary"
					size="md"
					className={cn("min-h-12", className)}
				>
					{icon}
					{title}
					{selectedValues.size > 0 ? (
						<>
							<Separator orientation="vertical" className="mx-0.5 h-4" />
							<Badge
								variant="secondary"
								className="rounded-sm px-1 font-normal lg:hidden"
							>
								{selectedValues.size}
							</Badge>
							<div className="hidden space-x-1 lg:flex">
								{selectedValues.size > 2 ? (
									<Badge
										variant="secondary"
										className="rounded-sm px-1 font-normal"
									>
										{selectedCountLabel?.(selectedValues.size) ??
											`${selectedValues.size} selected`}
									</Badge>
								) : (
									selectedOptions.map((option) => (
										<BadgeWithoutDot
											key={option.value.toString()}
											variant="secondary"
											className="rounded-sm px-1 font-normal"
										>
											{option.icon}
											{option.label}
										</BadgeWithoutDot>
									))
								)}
							</div>
						</>
					) : null}
				</Button>
			</PopoverTrigger>
			<PopoverContent
				className={cn(
					"w-fit max-w-md border-border bg-card p-0 text-foreground shadow-xl shadow-black/30",
					contentClassName,
				)}
				align="start"
				aria-label={title}
			>
				<Command
					className="bg-card"
					label={placeholder || `Filtrar ${title ?? "opções"}`}
					shouldFilter={shouldFilterLocally}
				>
					<CommandInput
						aria-label={placeholder || `Filtrar ${title ?? "opções"}`}
						placeholder={
							placeholder ||
							(title ? `Filter ${title.toLowerCase()}...` : "Filter")
						}
						value={searchValue}
						onValueChange={onSearchChange}
					/>
					<CommandList>
						<CommandEmpty>{emptyLabel}</CommandEmpty>
						<CommandGroup>
							{isLoading ? (
								<output
									className="block px-2 py-2 text-sm text-muted-foreground"
									aria-live="polite"
								>
									{loadingLabel}
								</output>
							) : null}
							{options.map((option) => {
								const isSelected = selectedValues.has(option.value);
								const count = option.count || facets?.get(option.value) || 0;

								return (
									<CommandItem
										key={option.value.toString()}
										className="flex cursor-pointer items-center gap-2 transition-colors select-auto hover:bg-secondary data-[selected=true]:bg-secondary"
										onSelect={() => handleOptionSelect(option)}
										style={{ userSelect: "auto", pointerEvents: "auto" }}
									>
										<Checkbox
											checked={isSelected}
											tabIndex={-1}
											aria-hidden="true"
											inert
											className="pointer-events-none"
										/>
										<div className="flex items-center gap-1.5">
											{option.icon}
											<span>{option.label}</span>
										</div>
										{count > 0 ? (
											<span className="ml-auto flex h-4 w-4 items-center justify-center text-xs">
												{count}
											</span>
										) : null}
									</CommandItem>
								);
							})}
						</CommandGroup>
						{selectedValues.size > 0 ? (
							<>
								<CommandSeparator />
								<CommandGroup>
									<CommandItem
										onSelect={handleClearFilter}
										className="cursor-pointer justify-center text-center text-red-600 transition-colors duration-200 select-auto hover:bg-red-800/10"
										style={{ userSelect: "auto", pointerEvents: "auto" }}
									>
										{clearLabel}
									</CommandItem>
								</CommandGroup>
							</>
						) : null}
					</CommandList>
				</Command>
			</PopoverContent>
		</Popover>
	);
}

export const Funnel = FunnelFilter;
