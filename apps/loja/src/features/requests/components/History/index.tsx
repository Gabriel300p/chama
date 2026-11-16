import { type Contact, dayKey } from "@chama/domain";
import {
	ColumnVisibility,
	DataPagination,
	DataTable,
	downloadCsv,
	ExportCsv,
	SelectFilter,
} from "@chama/ui/composites";
import { useMemo } from "react";
import { useHistory } from "../../hooks/useHistory";
import { exportHistory } from "../../model/export";
import { HistoryColumns } from "../../model/history";
import { RequesterSearchSchema, SortSchema } from "../../schemas/search";
import { HistoryRow } from "../HistoryRow";
import { HistoryToolbar } from "../HistoryToolbar";
import { historyColumns } from "./columns";
import { HistoryEmpty } from "./HistoryEmpty";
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
				<HistoryToolbar value={value} update={update} clear={history.clear} />
			</div>
			<div className={Styles.results}>
				<output className={Styles.count} aria-live="polite">
					{history.rows.length}{" "}
					{history.rows.length === 1
						? "contato encontrado"
						: "contatos encontrados"}
				</output>
				<div className={Styles.actions}>
					<ColumnVisibility
						columns={HistoryColumns.map((column) => ({
							...column,
							visible: visibility[column.id],
						}))}
						onChange={(id, visible) =>
							update({
								hidden: HistoryColumns.filter(
									(column) =>
										!column.required &&
										(column.id === id ? !visible : hidden.includes(column.id)),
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
			</div>
			<div className={Styles.mobileSort}>
				<SelectFilter
					label="Ordenar por"
					value={value.sort}
					onChange={(sort) => update({ sort: SortSchema.parse(sort) })}
					options={[
						{ value: "createdAt", label: "Solicitado em" },
						{ value: "reference", label: "Pedido" },
						{ value: "status", label: "Situação" },
					]}
				/>
				<SelectFilter
					label="Direção"
					value={value.direction}
					onChange={(direction) =>
						update({
							direction: RequesterSearchSchema.shape.direction.parse(direction),
						})
					}
					options={[
						{ value: "desc", label: "Decrescente" },
						{ value: "asc", label: "Crescente" },
					]}
				/>
			</div>
			{history.rows.length ? (
				<DataTable
					columns={columns}
					data={history.visible}
					caption="Histórico de contatos"
					getRowId={(contact) => contact.id}
					columnVisibility={visibility}
					sorting={sorting}
					onSortingChange={(change) => {
						const next =
							typeof change === "function" ? change(sorting) : change;
						const first = next[0];
						if (first)
							update({
								sort: SortSchema.parse(first.id),
								direction: first.desc ? "desc" : "asc",
							});
					}}
					renderMobile={(contact) => (
						<HistoryRow contact={contact} open={open} hidden={hidden} />
					)}
				/>
			) : (
				<HistoryEmpty hasContacts={contacts.length > 0} clear={history.clear} />
			)}
			<DataPagination
				page={history.page}
				pageSize={value.pageSize}
				total={history.rows.length}
				itemLabel="contatos"
				onPageChange={(page) => update({ page })}
				onPageSizeChange={(size) =>
					update({ pageSize: RequesterSearchSchema.shape.pageSize.parse(size) })
				}
			/>
		</section>
	);
}
export { History };
