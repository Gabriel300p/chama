import { useAdminOperationSettings } from "@chama/data";
import type { Contact } from "@chama/domain";
import { DEFAULT_ATTENTION_MINUTES } from "@chama/domain";
import {
	DataPagination,
	ResponsiveCrudDataTable,
	TableSortControls,
} from "@chama/ui/composites";
import { ChatsCircleIcon } from "@phosphor-icons/react";
import { useMemo } from "react";
import { ContactColumns } from "../models/columns";
import type { ContactSearch } from "../schemas/search";
import { contactColumns } from "./columns";
import { contactMobileCard, contactMobileLabels } from "./mobile-card";

const sorts: { value: ContactSearch["sort"]; label: string }[] = [
	{ value: "createdAt", label: "Data" },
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
	refreshing,
}: {
	refreshing: boolean;
	rows: Contact[];
	total: number;
	page: number;
	filters: ContactSearch;
	update: (patch: Partial<ContactSearch>) => void;
	open: (id: string) => void;
}) {
	const operation = useAdminOperationSettings();
	const attentionMinutes =
		operation.data?.attentionMinutes ?? DEFAULT_ATTENTION_MINUTES;
	const columns = useMemo(
		() => contactColumns(open, attentionMinutes),
		[open, attentionMinutes],
	);
	const sorting = [{ id: filters.sort, desc: filters.direction === "desc" }];
	return (
		<div className="px-5 pb-5 sm:px-6">
			<TableSortControls
				sort={filters.sort}
				direction={filters.direction}
				options={sorts}
				onChange={update}
			/>
			{total ? (
				<ResponsiveCrudDataTable
					columns={columns}
					columnVisibility={Object.fromEntries(
						ContactColumns.map((column) => [
							column.id,
							column.required || !filters.hidden.split(",").includes(column.id),
						]),
					)}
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
						contactMobileCard(contact, open, attentionMinutes, filters.hidden)
					}
				/>
			) : (
				<>
					<div className="flex min-h-64 flex-col items-center justify-center px-6 py-10 text-center">
						<ChatsCircleIcon className="mb-4 size-8 text-muted-foreground" />
						<h2 className="themed:font-brand-heading themed:font-display font-display text-lg font-[550]">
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
