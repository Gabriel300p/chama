import { formatPhone } from "@chama/domain";
import {
	type CrudMobileListLabels,
	ResponsiveCrudDataTable,
	TableSort,
} from "@chama/ui/composites";
import {
	CheckCircleIcon,
	MinusCircleIcon,
	PauseCircleIcon,
} from "@phosphor-icons/react";
import { Link, useSearch } from "@tanstack/react-router";
import type { ColumnDef } from "@tanstack/react-table";
import { useMemo } from "react";
import { EntityLink } from "../../../shared/components/EntityLink";
import { StatusBadge } from "../../../shared/components/StatusBadge";
import { StoreLogo } from "../../../shared/components/StoreLogo";
import { contactsSearch } from "../../../shared/navigation";
import {
	type DirectoryKind,
	type DirectoryRow,
	directoryColumns,
} from "../models/directory";
import type { DirectorySearch } from "../schemas/search";

const labels: CrudMobileListLabels = {
	listLabel: "Cadastros da operação",
	collapseAll: "Recolher todos",
	collapseRow: "Recolher informações",
	expandAll: "Expandir todos",
	expandRow: "Expandir informações",
	deselectAll: "Desmarcar todos",
	selectAll: "Selecionar todos",
	selectRow: "Selecionar cadastro",
	selectedOfTotal: (selected, total) => `${selected} de ${total} selecionados`,
	totalSummary: (total) => `${total} cadastros`,
};
function DirectoryTable({
	kind,
	rows,
	total,
	page,
	filters,
	update,
}: {
	kind: DirectoryKind;
	rows: DirectoryRow[];
	total: number;
	page: number;
	filters: DirectorySearch;
	update: (patch: Partial<DirectorySearch>) => void;
}) {
	const raw = useSearch({ strict: false });
	const definitions = directoryColumns(kind);
	const visible = (id: string) =>
		id === "name" || !filters.hidden.split(",").includes(id);
	const value = (row: DirectoryRow, key: DirectorySearch["sort"]) => {
		switch (key) {
			case "name":
				return (
					<div className="flex items-center gap-3">
						{kind === "stores" && <StoreLogo id={row.id} name={row.name} />}
						<div>
							<p className="font-semibold text-foreground">{row.name}</p>
							<p className="mt-1 text-xs text-muted-foreground">ID: {row.id}</p>
						</div>
					</div>
				);
			case "phone":
				return (
					<span className="select-all whitespace-nowrap tabular-nums">
						{formatPhone(row.phone)}
					</span>
				);
			case "related":
				return (
					<div className="flex items-center gap-2">
						{row.related.map((item) => (
							<EntityLink
								key={item.id}
								kind={kind === "stores" ? "couriers" : "stores"}
								id={item.id}
								name={item.name}
								className={
									kind === "couriers"
										? "justify-center rounded-xl transition-transform hover:-translate-y-0.5 motion-reduce:transform-none"
										: undefined
								}
							>
								{kind === "couriers" ? (
									<>
										<StoreLogo id={item.id} name={item.name} />
										<span className="sr-only">{item.name}</span>
									</>
								) : (
									item.name
								)}
							</EntityLink>
						))}
					</div>
				);
			case "availability":
				return (
					<div>
						<StatusBadge
							tone={
								row.availability
									? row.availability.paused
										? "warning"
										: "brand"
									: "neutral"
							}
							icon={
								row.availability ? (
									row.availability.paused ? (
										<PauseCircleIcon className="size-3.5" aria-hidden="true" />
									) : (
										<CheckCircleIcon className="size-3.5" aria-hidden="true" />
									)
								) : (
									<MinusCircleIcon className="size-3.5" aria-hidden="true" />
								)
							}
						>
							{row.availability
								? row.availability.paused
									? "Pausada"
									: "Disponível"
								: "Não informada"}
						</StatusBadge>
						{row.availability?.paused && row.availability.reason && (
							<p className="mt-2 max-w-xs whitespace-pre-wrap break-words text-xs text-muted-foreground">
								{row.availability.reason}
							</p>
						)}
					</div>
				);
			default:
				return (
					<Link
						key={key}
						to="/contatos"
						search={contactsSearch(raw, {
							period: filters.period,
							[kind === "stores" ? "store" : "courier"]: row.id,
							status: key === "pending" ? "pending" : "all",
							result:
								key === "attended"
									? "informed"
									: key === "dismissed"
										? "dismissed"
										: "all",
							direction: "desc",
						})}
						className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-foreground underline-offset-4 hover:bg-secondary hover:underline"
						aria-label={`${key === "total" ? "Contatos" : key === "pending" ? "Aguardando" : key === "dismissed" ? "Dispensados" : "Retornos informados"} de ${row.name}`}
					>
						{row[key]}
					</Link>
				);
		}
	};
	// Columns are controlled externally; cells receive the current URL context.
	const columns: ColumnDef<DirectoryRow>[] = definitions.map((definition) => ({
		id: definition.id,
		accessorKey: definition.id,
		enableHiding: !definition.required,
		meta: { label: definition.label },
		header: ({ column }) => (
			<TableSort column={column} ariaLabel={definition.label}>
				{definition.label}
			</TableSort>
		),
		cell: ({ row }) => value(row.original, definition.id),
	}));
	const sorting = useMemo(
		() => [{ id: filters.sort, desc: filters.direction === "desc" }],
		[filters.sort, filters.direction],
	);
	return (
		<ResponsiveCrudDataTable
			columns={columns}
			data={rows}
			getRowId={(row) => row.id}
			caption={
				kind === "stores" ? "Cadastro de lojas" : "Cadastro de entregadores"
			}
			manualSorting
			isBulkSelectionEnabled={false}
			enableAnimations={false}
			columnVisibility={Object.fromEntries(
				definitions.map((column) => [column.id, visible(column.id)]),
			)}
			sorting={sorting}
			onSortingChange={(change) => {
				const next = typeof change === "function" ? change(sorting) : change;
				const id = next[0]?.id;
				update({
					sort:
						(definitions.find((column) => column.id === id)
							?.id as DirectorySearch["sort"]) ?? "name",
					direction: next[0]?.desc ? "desc" : "asc",
				});
			}}
			pagination={{
				page,
				limit: filters.pageSize,
				total,
				total_pages: Math.max(1, Math.ceil(total / filters.pageSize)),
			}}
			onPageChange={(page) => update({ page })}
			onPageSizeChange={(size) =>
				update({ pageSize: size as DirectorySearch["pageSize"] })
			}
			pageSizeOptions={[10, 25, 50]}
			paginationLabels={{
				items: kind === "stores" ? "lojas" : "entregadores",
				rowsPerPage: "Por página",
				page: (current, pages) => `${current} de ${pages}`,
				previous: "Página anterior",
				next: "Próxima página",
			}}
			mobileLabels={labels}
			emptyState={
				<div className="px-6 py-14 text-center">
					<h2 className="themed:font-brand-heading themed:font-display font-display text-lg font-semibold">
						Nenhum cadastro corresponde aos filtros
					</h2>
					<p className="mt-2 text-sm text-muted-foreground">
						Confira a referência ou limpe os filtros para ampliar a consulta.
					</p>
				</div>
			}
			renderMobileCard={(row) => {
				return {
					title:
						kind === "stores" ? (
							<span className="flex items-center gap-3">
								<StoreLogo id={row.id} name={row.name} />
								<span>{row.name}</span>
							</span>
						) : (
							row.name
						),
					subtitle: `ID: ${row.id}`,
					previewItem: visible("phone")
						? {
								id: "phone",
								label:
									kind === "stores"
										? "Telefone cadastrado"
										: "Telefone interno",
								value: value(row, "phone"),
							}
						: undefined,
					detailItems: definitions
						.filter(
							(column) =>
								column.id !== "name" &&
								column.id !== "phone" &&
								visible(column.id),
						)
						.map((column) => ({
							id: column.id,
							label: column.label,
							value: value(row, column.id),
						})),
				};
			}}
		/>
	);
}
export { DirectoryTable };
