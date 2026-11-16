import { useContacts } from "@chama/data";
import { useCallback, useState } from "react";
import { ContactDialog } from "../../../shared/components/ContactDialog";
import { PageHeader } from "../../../shared/components/PageHeader";
import { QueryNotice } from "../../../shared/components/QueryNotice";
import { ContactFilters } from "../components/ContactFilters";
import { ContactResults } from "../components/ContactResults";
import { useContactFilters } from "../hooks/useContactFilters";
import { selectContacts } from "../models/contacts";

function ContactsPage() {
	const query = useContacts();
	const { filters, update, clear, active } = useContactFilters();
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const open = useCallback((id: string) => setSelectedId(id), []);
	const contacts = query.data ?? [];
	const results = selectContacts(contacts, filters);
	return (
		<>
			<PageHeader
				title="Contatos"
				description="Cada solicitação, do primeiro aviso à conversa confirmada."
				refresh={() => void query.refetch()}
				refreshing={query.isFetching}
				updatedAt={query.dataUpdatedAt}
			/>
			<QueryNotice
				loading={query.isPending}
				error={query.isError}
				retry={() => void query.refetch()}
			/>
			{query.data && (
				<section
					aria-label="Consulta de contatos"
					className="overflow-hidden rounded-2xl bg-card"
				>
					<ContactFilters
						filters={filters}
						update={update}
						clear={clear}
						active={active}
					/>
					<ContactResults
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
