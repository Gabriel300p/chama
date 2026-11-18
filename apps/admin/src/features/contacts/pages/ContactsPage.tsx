import { useContacts } from "@chama/data";
import { dayKey } from "@chama/domain";
import { downloadCsv, TableQueryActions, useToast } from "@chama/ui/composites";
import { useCallback, useMemo, useState } from "react";
import { ContactDialog } from "../../../shared/components/ContactDialog";
import { PageHeader } from "../../../shared/components/PageHeader";
import { QueryNotice } from "../../../shared/components/QueryNotice";
import { useOperationClock } from "../../../shared/hooks/useOperationClock";
import { paginateRows } from "../../../shared/models/pagination";
import { ContactFilters } from "../components/ContactFilters";
import { ContactResults } from "../components/ContactResults";
import { useContactFilters } from "../hooks/useContactFilters";
import { ContactColumns } from "../models/columns";
import { selectContactRows } from "../models/contacts";
import { exportContacts } from "../models/export";

function ContactsPage() {
	const { showToast } = useToast();
	const query = useContacts();
	const { filters, update, clear, active } = useContactFilters();
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const open = useCallback((id: string) => setSelectedId(id), []);
	const contacts = query.data ?? [];
	const {
		search,
		status,
		store,
		courier,
		period,
		sort,
		direction,
		reopened,
		result,
		closure,
	} = filters;
	const criteria = useMemo(
		() => ({
			search,
			status,
			store,
			courier,
			period,
			sort,
			direction,
			reopened,
			result,
			closure,
		}),
		[
			search,
			status,
			store,
			courier,
			period,
			sort,
			direction,
			reopened,
			result,
			closure,
		],
	);
	const nowStamp = useOperationClock(query.dataUpdatedAt).getTime();
	const filtered = useMemo(
		() => selectContactRows(query.data ?? [], criteria, new Date(nowStamp)),
		[query.data, criteria, nowStamp],
	);
	const results = {
		filtered,
		...paginateRows(filtered, filters.page, filters.pageSize),
	};
	return (
		<>
			<PageHeader
				title="Contatos"
				refresh={() => void query.refetch()}
				refreshing={query.isFetching}
				updatedAt={query.dataUpdatedAt}
			/>
			<QueryNotice
				loading={query.isPending}
				error={query.isError}
				hasData={query.data !== undefined}
				retry={() => void query.refetch()}
			/>
			{query.data && (
				<section
					aria-label="Consulta de contatos"
					className="overflow-hidden rounded-3xl bg-card shadow-admin-shell"
				>
					<ContactFilters
						filters={filters}
						update={update}
						clear={clear}
						actions={
							<TableQueryActions
								exportCompact
								columns={ContactColumns}
								hidden={filters.hidden}
								onHiddenChange={(hidden) => update({ hidden })}
								disabled={!results.total}
								onExport={() => {
									downloadCsv(
										exportContacts(results.filtered, filters.hidden),
										`chama-contatos-${dayKey(new Date())}.csv`,
									);
									showToast({
										type: "success",
										title: "CSV gerado",
										message: `${results.total} ${results.total === 1 ? "contato exportado" : "contatos exportados"}.`,
									});
								}}
							/>
						}
						active={active}
					/>
					<ContactResults
						refreshing={query.isFetching}
						rows={results.rows}
						total={results.total}
						page={results.page}
						filters={filters}
						update={update}
						open={open}
					/>
				</section>
			)}
			<ContactDialog
				contact={contacts.find((contact) => contact.id === selectedId)}
				close={() => setSelectedId(null)}
			/>
		</>
	);
}
export { ContactsPage };
