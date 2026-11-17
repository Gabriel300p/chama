import { type Contact, dayKey } from "@chama/domain";
import {
	downloadCsv,
	ResponsiveCrudDataTable,
	TableQueryActions,
	useToast,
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

function History({
	contacts,
	open,
}: {
	contacts: Contact[];
	open: (id: string) => void;
}) {
	const history = useHistory(contacts);
	const { showToast } = useToast();
	const { value, update } = history;
	const columns = useMemo(() => historyColumns(open), [open]);
	const hidden = value.hidden.split(",");
	const visibility = Object.fromEntries(
		HistoryColumns.map((column) => [column.id, !hidden.includes(column.id)]),
	);
	const sorting = [{ id: value.sort, desc: value.direction === "desc" }];
	return (
		<section
			className="min-w-0 overflow-hidden rounded-2xl bg-card"
			aria-label="Histórico de contatos"
		>
			<div className="p-4 md:p-6">
				<HistoryToolbar
					value={value}
					update={update}
					clear={history.clear}
					actions={
						<TableQueryActions
							columns={HistoryColumns}
							exportIconOnly
							hidden={value.hidden}
							onHiddenChange={(hidden) => update({ hidden })}
							disabled={!history.rows.length}
							onExport={() => {
								downloadCsv(
									exportHistory(history.rows, value.hidden),
									`chama-contatos-${dayKey(new Date())}.csv`,
								);
								showToast({
									type: "success",
									title: "CSV gerado",
									message: `${history.rows.length} ${history.rows.length === 1 ? "contato exportado" : "contatos exportados"}.`,
								});
							}}
						/>
					}
				/>
			</div>
			<div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-5 md:px-6">
				<output className="text-xs text-muted-foreground" aria-live="polite">
					{history.rows.length}{" "}
					{history.rows.length === 1
						? "contato encontrado"
						: "contatos encontrados"}
				</output>
			</div>
			<div className="px-4 pb-5 md:px-6 md:pb-6">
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
