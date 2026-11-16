import { type Contact, dayKey } from "@chama/domain";
import {
	ColumnVisibility,
	downloadCsv,
	ExportCsv,
	Funnel,
	ResponsiveCrudDataTable,
} from "@chama/ui/composites";
import { useMemo } from "react";
import { useHistory } from "../../hooks/useHistory";
import { exportHistory } from "../../model/export";
import { HistoryColumns } from "../../model/history";
import { RequesterSearchSchema, SortSchema } from "../../schemas/search";
import { HistoryToolbar } from "../HistoryToolbar";
import { historyColumns } from "./columns";
import { HistoryEmpty } from "./HistoryEmpty";
import { MobileLabels, PaginationLabelsPt } from "./labels";
import { historyMobileCard } from "./mobileCard";
import { Styles } from "./styles";

function History({
	contacts,
	open,
}: {
	contacts: Contact[];
	open: (id: string) => void;
}) {
	const history = useHistory(contacts);
	const { value, update } = history;
	const columns = useMemo(() => historyColumns(open), [open]);
	const hidden = value.hidden.split(",");
	const visibility = Object.fromEntries(
		HistoryColumns.map((column) => [column.id, !hidden.includes(column.id)]),
	);
	const sorting = [{ id: value.sort, desc: value.direction === "desc" }];
	return (
		<section className={Styles.panel} aria-label="Histórico de contatos">
			<div className={Styles.toolbar}>
				<HistoryToolbar
					value={value}
					update={update}
					clear={history.clear}
					actions={
						<div className={Styles.actions}>
							<ColumnVisibility
								iconOnly
								columns={HistoryColumns.map((column) => ({
									...column,
									visible: visibility[column.id],
								}))}
								onChange={(id, visible) =>
									update({
										hidden: HistoryColumns.filter(
											(column) =>
												!column.required &&
												(column.id === id
													? !visible
													: hidden.includes(column.id)),
										)
											.map((column) => column.id)
											.join(","),
									})
								}
								onReset={() => update({ hidden: "" })}
							/>
							<ExportCsv
								disabled={!history.rows.length}
								onExport={() =>
									downloadCsv(
										exportHistory(history.rows, value.hidden),
										`chama-contatos-${dayKey(new Date())}.csv`,
									)
								}
							/>
						</div>
					}
				/>
			</div>
			<div className={Styles.results}>
				<output className={Styles.count} aria-live="polite">
					{history.rows.length}{" "}
					{history.rows.length === 1
						? "contato encontrado"
						: "contatos encontrados"}
				</output>
			</div>
			<div className={Styles.mobileSort}>
				<Funnel
					title="Ordenar por"
					value={[value.sort]}
					selectionMode="single"
					placeholder="Buscar ordenação…"
					emptyLabel="Nenhuma opção encontrada"
					clearLabel="Restaurar ordenação"
					onChange={(selected) =>
						update({ sort: SortSchema.parse(selected[0] ?? "createdAt") })
					}
					options={[
						{ value: "createdAt", label: "Solicitado em" },
						{ value: "reference", label: "Pedido" },
						{ value: "status", label: "Situação" },
					]}
				/>
				<Funnel
					title="Direção"
					value={[value.direction]}
					selectionMode="single"
					placeholder="Buscar direção…"
					emptyLabel="Nenhuma opção encontrada"
					clearLabel="Restaurar direção"
					onChange={(selected) =>
						update({
							direction: RequesterSearchSchema.shape.direction.parse(
								selected[0] ?? "desc",
							),
						})
					}
					options={[
						{ value: "desc", label: "Decrescente" },
						{ value: "asc", label: "Crescente" },
					]}
				/>
			</div>
			<div className={Styles.table}>
				<ResponsiveCrudDataTable
					emptyState={
						<HistoryEmpty
							hasContacts={contacts.length > 0}
							clear={history.clear}
						/>
					}
					columns={columns}
					data={history.visible}
					getRowId={(contact) => contact.id}
					caption="Histórico de contatos"
					manualSorting
					isBulkSelectionEnabled={false}
					enableAnimations={false}
					columnVisibility={visibility}
					sorting={sorting}
					onSortingChange={(change) => {
						const next =
							typeof change === "function" ? change(sorting) : change;
						update({
							sort: next[0] ? SortSchema.parse(next[0].id) : "createdAt",
							direction: next[0]?.desc === false ? "asc" : "desc",
						});
					}}
					pagination={{
						page: history.page,
						limit: value.pageSize,
						total: history.rows.length,
						total_pages: Math.max(
							1,
							Math.ceil(history.rows.length / value.pageSize),
						),
					}}
					pageSizeOptions={[10, 25, 50]}
					paginationLabels={PaginationLabelsPt}
					mobileLabels={MobileLabels}
					onPageChange={(page) => update({ page })}
					onPageSizeChange={(size) =>
						update({
							pageSize: RequesterSearchSchema.shape.pageSize.parse(size),
						})
					}
					renderMobileCard={(contact) =>
						historyMobileCard(contact, hidden, open)
					}
				/>
			</div>
		</section>
	);
}
export { History };
