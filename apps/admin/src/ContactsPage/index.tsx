import type { Contact } from "@chama/domain";
import { Pagination } from "@chama/ui";
import { ContactTable } from "../ContactTable";
import { Filters } from "../Filters";
import type { Filters as FilterValue } from "../hooks/useFilters";
import { Overview } from "../Overview";

function ContactsPage({
	contacts,
	filters,
	update,
	active,
	clear,
	open,
}: {
	contacts: Contact[];
	filters: FilterValue;
	update: (patch: Partial<FilterValue>) => void;
	active: boolean;
	clear: () => void;
	open: (id: string) => void;
}) {
	const page = Math.min(
		filters.page,
		Math.max(1, Math.ceil(contacts.length / 10)),
	);
	return (
		<>
			<Overview contacts={contacts} />
			<p className="metrics-note">
				Indicadores de todos os contatos que correspondem aos filtros.
			</p>
			<section className="contacts-panel">
				<Filters
					value={filters}
					update={update}
					active={active}
					clear={clear}
				/>
				<ContactTable
					contacts={contacts.slice((page - 1) * 10, page * 10)}
					open={open}
				/>
				<Pagination
					page={page}
					total={contacts.length}
					onChange={(page) => update({ page })}
				/>
			</section>
		</>
	);
}
export { ContactsPage };
