import { CaretDownIcon, CaretUpIcon } from "@phosphor-icons/react";
import type { OnChangeFn, RowSelectionState } from "@tanstack/react-table";
import * as React from "react";

import { cn } from "../../cn";
import { Button } from "../../primitives/Button/Button";
import { Checkbox } from "../../primitives/ported/checkbox";
import { Separator } from "../../primitives/ported/separator";
import { Switch } from "../../primitives/ported/switch";

export interface CrudMobileListLabels {
	listLabel?: string;
	collapseAll: string;
	collapseRow: string;
	deselectAll: string;
	expandAll: string;
	expandRow: string;
	selectAll: string;
	selectedOfTotal: (selected: number, total: number) => React.ReactNode;
	selectRow: string;
	totalSummary: (total: number) => React.ReactNode;
}

export interface CrudMobileCardDetailItem {
	id: string;
	icon?: React.ReactNode;
	label: React.ReactNode;
	layout?: "inline" | "stacked";
	value: React.ReactNode;
	className?: string;
	valueClassName?: string;
}

export interface CrudMobileCardConfig {
	className?: string;
	appearance?: "default" | "soft";
	subtitleClassName?: string;
	actions?: React.ReactNode;
	avatar?: React.ReactNode;
	detailItems?: CrudMobileCardDetailItem[];
	footer?: React.ReactNode;
	preview?: React.ReactNode;
	hidePreviewWhenExpanded?: boolean;
	previewItem?: CrudMobileCardDetailItem;
	subtitle?: React.ReactNode;
	title: React.ReactNode;
}

interface CrudMobileRecordCardProps {
	card: CrudMobileCardConfig;
	isExpanded: boolean;
	isSelected: boolean;
	onToggleExpanded: () => void;
	selectionControl?: React.ReactNode;
	labels: Pick<CrudMobileListLabels, "collapseRow" | "expandRow">;
}

function CrudMobileCardDetailRow({
	item,
	variant = "expanded",
}: {
	item: CrudMobileCardDetailItem;
	variant?: "preview" | "expanded";
}) {
	const isStacked = item.layout === "stacked";

	return (
		<div
			className={cn(
				isStacked
					? "grid gap-1.5 text-sm leading-5"
					: "grid grid-cols-[max-content_minmax(0,1fr)] items-start gap-4 text-sm leading-5",
				variant === "preview" && "text-[13px] leading-5",
				item.className,
			)}
		>
			<dt
				className={cn(
					"flex min-w-0 items-start gap-2 font-medium text-muted-foreground",
					!isStacked && "max-w-[8.5rem]",
				)}
			>
				{item.icon ? (
					<span className="mt-0.5 shrink-0 text-muted-foreground">
						{item.icon}
					</span>
				) : null}
				<span className="min-w-0">{item.label}</span>
			</dt>
			<dd
				className={cn(
					"min-w-0 font-medium break-words text-foreground",
					isStacked ? "text-left" : "text-right",
					isStacked && item.icon && "pl-6",
					variant === "preview" && "text-foreground",
					item.valueClassName,
				)}
			>
				{item.value}
			</dd>
		</div>
	);
}

function CrudMobileRecordCard({
	card,
	isExpanded,
	isSelected,
	labels,
	onToggleExpanded,
	selectionControl,
}: CrudMobileRecordCardProps) {
	const hasExpandedContent = Boolean(card.detailItems?.length || card.footer);
	const previewItem =
		card.previewItem ??
		(card.preview
			? {
					id: "preview",
					label: "",
					value: card.preview,
				}
			: undefined);

	const showPreview = Boolean(
		previewItem && (!isExpanded || !card.hidePreviewWhenExpanded),
	);
	return (
		<article
			data-slot="crud-mobile-card"
			className={cn(
				"overflow-hidden rounded-md border border-border/60 bg-card/35 shadow-[0_1px_0_rgba(255,255,255,0.03),0_14px_28px_rgba(0,0,0,0.18)] transition-colors",
				isSelected && "border-primary/65 shadow-primary/10 bg-card/55",
				card.className,
			)}
		>
			<div className="flex items-start gap-3 p-4">
				{card.avatar ? <div className="shrink-0">{card.avatar}</div> : null}

				<div className="min-w-0 flex-1 pt-0.5">
					<h3 className="themed:font-brand-heading themed:font-display truncate text-[15px] leading-5 font-semibold text-foreground">
						{card.title}
					</h3>
					{card.subtitle ? (
						<p
							className={cn(
								"mt-0.5 truncate text-sm leading-5 text-muted-foreground",
								card.subtitleClassName,
							)}
						>
							{card.subtitle}
						</p>
					) : null}
				</div>

				<div className="flex shrink-0 items-center gap-1.5">
					{selectionControl ? (
						<div className="flex size-8 items-center justify-center rounded-md bg-card/55">
							{selectionControl}
						</div>
					) : null}

					<Button
						type="button"
						variant="ghost"
						size="icon"
						onClick={onToggleExpanded}
						disabled={!hasExpandedContent}
						aria-expanded={isExpanded}
						aria-label={isExpanded ? labels.collapseRow : labels.expandRow}
						className="size-12 rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground"
					>
						{isExpanded ? (
							<CaretUpIcon className="size-4" weight="bold" />
						) : (
							<CaretDownIcon className="size-4" weight="bold" />
						)}
					</Button>

					{card.actions ? (
						<>
							<Separator orientation="vertical" className="h-6 bg-secondary" />
							<div className="flex items-center">{card.actions}</div>
						</>
					) : null}
				</div>
			</div>

			{showPreview && previewItem ? (
				<div
					className={cn(
						"border-t border-border/75 px-4 py-3",
						card.appearance === "soft"
							? "bg-transparent"
							: "border-dashed bg-card/25",
					)}
				>
					<dl>
						<CrudMobileCardDetailRow item={previewItem} variant="preview" />
					</dl>
				</div>
			) : null}

			{isExpanded && hasExpandedContent ? (
				<div
					className={cn(
						"space-y-4 bg-card/15 px-4 pb-4",
						showPreview
							? "pt-0"
							: "border-t border-dashed border-border/75 pt-3.5",
					)}
				>
					{card.detailItems?.length ? (
						<dl className="grid gap-3.5">
							{card.detailItems.map((item) => (
								<CrudMobileCardDetailRow key={item.id} item={item} />
							))}
						</dl>
					) : null}

					{card.footer ? <div>{card.footer}</div> : null}
				</div>
			) : null}
		</article>
	);
}

export interface CrudMobileListProps<TData> {
	className?: string;
	data: TData[];
	getIsRowSelectable?: (item: TData) => boolean;
	getRowId: (item: TData) => string;
	isBulkSelectionEnabled?: boolean;
	labels: CrudMobileListLabels;
	onRowSelectionChange?: OnChangeFn<RowSelectionState>;
	renderCard: (item: TData) => CrudMobileCardConfig;
	rowSelection?: RowSelectionState;
	totalItems?: number;
}

export function CrudMobileList<TData>({
	className,
	data,
	getIsRowSelectable,
	getRowId,
	isBulkSelectionEnabled = true,
	labels,
	onRowSelectionChange,
	renderCard,
	rowSelection = {},
	totalItems,
}: CrudMobileListProps<TData>) {
	const expandAllId = React.useId();
	const [expandedRowIds, setExpandedRowIds] = React.useState<Set<string>>(
		() => new Set(),
	);
	const visibleRowIds = data.map(getRowId);
	const selectableItems = data.filter(
		(item) => getIsRowSelectable?.(item) ?? true,
	);
	const selectedIds = Object.keys(rowSelection).filter(
		(id) => rowSelection[id],
	);
	const allRowsExpanded =
		visibleRowIds.length > 0 &&
		visibleRowIds.every((id) => expandedRowIds.has(id));
	const selectionEnabled =
		isBulkSelectionEnabled && Boolean(onRowSelectionChange);
	const allPageRowsSelected =
		selectableItems.length > 0 &&
		selectableItems.every((item) => rowSelection[getRowId(item)] === true);
	const somePageRowsSelected =
		!allPageRowsSelected &&
		selectableItems.some((item) => rowSelection[getRowId(item)] === true);
	const pageCheckedState = allPageRowsSelected
		? true
		: somePageRowsSelected
			? "indeterminate"
			: false;
	const resolvedTotalItems = totalItems ?? data.length;

	const toggleAllExpanded = (checked: boolean) => {
		setExpandedRowIds((current) => {
			const next = new Set(current);

			visibleRowIds.forEach((id) => {
				if (checked) {
					next.add(id);
				} else {
					next.delete(id);
				}
			});

			return next;
		});
	};

	const toggleRowExpanded = (rowId: string) => {
		setExpandedRowIds((current) => {
			const next = new Set(current);

			if (next.has(rowId)) {
				next.delete(rowId);
			} else {
				next.add(rowId);
			}

			return next;
		});
	};

	const togglePageSelection = (checked: boolean) => {
		onRowSelectionChange?.((previous) => {
			const nextSelection = { ...previous };

			selectableItems.forEach((item) => {
				nextSelection[getRowId(item)] = checked;
			});

			return nextSelection;
		});
	};

	const toggleRowSelection = (rowId: string, checked: boolean) => {
		onRowSelectionChange?.((previous) => ({
			...previous,
			[rowId]: checked,
		}));
	};

	return (
		<section
			aria-label={labels.listLabel ?? "Registros"}
			data-slot="crud-mobile-list"
			className={cn("space-y-3.5 md:hidden", className)}
		>
			<div className="flex items-center justify-between gap-3 rounded-md border border-border/80 bg-card/65 px-3 py-2.5">
				<p className="min-w-0 text-sm text-muted-foreground">
					{labels.totalSummary(resolvedTotalItems)}
				</p>
				<label
					htmlFor={expandAllId}
					className="flex min-h-12 shrink-0 items-center gap-2 text-sm font-medium text-foreground"
				>
					<span>{allRowsExpanded ? labels.collapseAll : labels.expandAll}</span>
					<Switch
						id={expandAllId}
						checked={allRowsExpanded}
						onCheckedChange={toggleAllExpanded}
						aria-label={allRowsExpanded ? labels.collapseAll : labels.expandAll}
						className="data-[state=unchecked]:bg-secondary"
					/>
				</label>
			</div>

			{selectionEnabled ? (
				<div className="flex items-center justify-between gap-3 rounded-md border border-border/80 bg-card/50 px-3 py-2.5">
					<div className="flex min-w-0 items-center gap-2">
						<Checkbox
							checked={pageCheckedState}
							onCheckedChange={(value) => togglePageSelection(!!value)}
							aria-label={
								allPageRowsSelected ? labels.deselectAll : labels.selectAll
							}
						/>
						<span className="truncate text-sm text-foreground">
							{allPageRowsSelected ? labels.deselectAll : labels.selectAll}
						</span>
					</div>
					<span className="shrink-0 text-xs text-muted-foreground">
						{labels.selectedOfTotal(selectedIds.length, selectableItems.length)}
					</span>
				</div>
			) : null}

			{data.map((item) => {
				const rowId = getRowId(item);
				const isExpanded = expandedRowIds.has(rowId);
				const isSelectable = getIsRowSelectable?.(item) ?? true;

				return (
					<CrudMobileRecordCard
						key={rowId}
						card={renderCard(item)}
						isExpanded={isExpanded}
						isSelected={rowSelection[rowId] === true}
						labels={labels}
						onToggleExpanded={() => toggleRowExpanded(rowId)}
						selectionControl={
							selectionEnabled ? (
								<Checkbox
									checked={rowSelection[rowId] === true}
									disabled={!isSelectable}
									onCheckedChange={(value) =>
										toggleRowSelection(rowId, !!value)
									}
									aria-label={labels.selectRow}
								/>
							) : undefined
						}
					/>
				);
			})}
		</section>
	);
}
