import { useAdminOperationSettings } from "@chama/data";
import type { Contact } from "@chama/domain";
import { DEFAULT_ATTENTION_MINUTES } from "@chama/domain";
import {
	DataPagination,
	ExportCsv,
	ResponsiveCrudDataTable,
} from "@chama/ui/composites";
import { Select } from "@chama/ui/primitives";
import { ChatsCircleIcon } from "@phosphor-icons/react";
import { useMemo } from "react";
import { useTablePreferences } from "../../../shared/preferences/context";
import type { ContactSearch } from "../schemas/search";
import { contactColumns } from "./columns";
import { contactMobileCard, contactMobileLabels } from "./mobile-card";
import { contactTable } from "./styles";

const sorts: { value: ContactSearch["sort"]; label: string }[] = [
	{ value: "createdAt", label: "Data de criação" },
	{ value: "reference", label: "Pedido" },
	{ value: "store", label: "Loja" },
	{ value: "courier", label: "Entregador" },
	{ value: "status", label: "Situação" },
	{ value: "waiting", label: "Espera" },
];
function ContactResults({
	rows,
	total,
	page,
	filters,
	update,
	open,
	onExport,
	refreshing,
}: {
	onExport: () => void;
	refreshing: boolean;
	rows: Contact[];
	total: number;
	page: number;
	filters: ContactSearch;
	update: (patch: Partial<ContactSearch>) => void;
	open: (id: string) => void;
}) {
	const { preferences } = useTablePreferences();
	const operation = useAdminOperationSettings();
	const attentionMinutes =
		operation.data?.attentionMinutes ?? DEFAULT_ATTENTION_MINUTES;
	const columns = useMemo(
		() => contactColumns(open, attentionMinutes),
		[open, attentionMinutes],
	);
	const sorting = [{ id: filters.sort, desc: filters.direction === "desc" }];
	return (
		<div className={contactTable({ density: preferences.density })}>
			<div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/50 py-3">
				<output className="text-xs text-muted-foreground">
					{total} {total === 1 ? "contato encontrado" : "contatos encontrados"}
				</output>
				<div className="flex flex-wrap gap-2">
					<ExportCsv disabled={!total} onExport={onExport} />
					<label className="sr-only" htmlFor="sort-contacts">
						Ordenar por
					</label>
					<Select
						id="sort-contacts"
						className="min-h-12 w-auto py-2 text-xs"
						value={filters.sort}
						onChange={(event) =>
							update({ sort: event.target.value as ContactSearch["sort"] })
						}
					>
						{sorts.map((sort) => (
							<option key={sort.value} value={sort.value}>
								{sort.label}
							</option>
						))}
					</Select>
					<label className="sr-only" htmlFor="sort-direction">
						Direção da ordenação
					</label>
					<Select
						id="sort-direction"
						className="min-h-12 w-auto py-2 text-xs"
						value={filters.direction}
						onChange={(event) =>
							update({
								direction: event.target.value as ContactSearch["direction"],
							})
						}
					>
						<option value="desc">Decrescente</option>
						<option value="asc">Crescente</option>
					</Select>
				</div>
			</div>
			{total ? (
				<ResponsiveCrudDataTable
					columns={columns}
					enableAnimations={false}
					isFiltering={refreshing}
					manualSorting
					isBulkSelectionEnabled={false}
					mobileLabels={contactMobileLabels}
					pagination={{
						page,
						limit: filters.pageSize,
						total,
						total_pages: Math.max(1, Math.ceil(total / filters.pageSize)),
					}}
					onPageChange={(value) => update({ page: value })}
					onPageSizeChange={(size) =>
						update({ pageSize: size as ContactSearch["pageSize"] })
					}
					pageSizeOptions={[10, 25, 50]}
					paginationLabels={{
						items: "contatos",
						rowsPerPage: "Contatos por página",
						page: (current, pages) => `${current} de ${pages}`,
						previous: "Página anterior",
						next: "Próxima página",
					}}
					columnVisibility={preferences.columns}
					data={rows}
					caption="Solicitações de contato e situação do retorno"
					getRowId={(contact) => contact.id}
					sorting={sorting}
					onSortingChange={(change) => {
						const next =
							typeof change === "function" ? change(sorting) : change;
						const first = next[0];
						if (!first) update({ sort: "createdAt", direction: "desc" });
						if (first)
							update({
								sort: first.id as ContactSearch["sort"],
								direction: first.desc ? "desc" : "asc",
							});
					}}
					renderMobileCard={(contact) =>
						contactMobileCard(contact, open, attentionMinutes, preferences)
					}
				/>
			) : (
				<>
					<div className="flex min-h-64 flex-col items-center justify-center px-6 py-10 text-center">
						<ChatsCircleIcon className="mb-4 size-8 text-muted-foreground" />
						<h2 className="font-display text-lg font-[550]">
							Nenhum contato corresponde aos filtros
						</h2>
						<p className="mt-2 max-w-sm text-sm text-muted-foreground">
							Experimente outro período ou limpe os filtros para ampliar a
							consulta.
						</p>
					</div>
					<DataPagination
						page={1}
						pageSize={filters.pageSize}
						total={0}
						itemLabel="contatos"
						onPageChange={(value) => update({ page: value })}
						onPageSizeChange={(size) =>
							update({ pageSize: size as ContactSearch["pageSize"] })
						}
					/>
				</>
			)}
		</div>
	);
}
export { ContactResults };
