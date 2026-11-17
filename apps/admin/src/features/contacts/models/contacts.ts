import { type Contact, contactsInPeriod, hasReopened } from "@chama/domain";
import {
	adminContactStatus,
	contactStatusLabels,
} from "../../../shared/models/contact-status";
import { paginateRows } from "../../../shared/models/pagination";
import type { ContactSearch } from "../schemas/search";

const collator = new Intl.Collator("pt-BR", {
	numeric: true,
	sensitivity: "base",
});
type ContactCriteria = Omit<ContactSearch, "page" | "pageSize" | "hidden">;
function selectContactRows(
	contacts: Contact[],
	filters: ContactCriteria,
	now = new Date(),
) {
	const periodContacts =
		filters.period === "all"
			? contacts
			: contactsInPeriod(contacts, filters.period, now);
	const reference = filters.search.trim().toLocaleLowerCase("pt-BR");
	const filtered = periodContacts.filter(
		(contact) =>
			(filters.status === "all" ||
				(filters.status === "reopened"
					? adminContactStatus(contact) === "reopened"
					: contact.status === filters.status)) &&
			(filters.reopened !== "yes" || hasReopened(contact)) &&
			(filters.result === "all" ||
				(filters.result === "informed"
					? Boolean(contact.courierConfirmedAt)
					: contact.closureKind === "store_dismissed" ||
						contact.closureKind === "legacy_dismissed")) &&
			(filters.closure === "all" || contact.closureKind === filters.closure) &&
			(filters.store === "all" || contact.storeId === filters.store) &&
			(filters.courier === "all" || contact.courierId === filters.courier) &&
			[contact.reference, contact.message].some((value) =>
				value.toLocaleLowerCase("pt-BR").includes(reference),
			),
	);
	const direction = filters.direction === "asc" ? 1 : -1;
	const sorted = filtered.sort((a, b) => {
		let comparison: number;
		if (filters.sort === "waiting") {
			const waiting = (contact: Contact) =>
				contact.status === "pending"
					? Math.max(0, now.getTime() - Date.parse(contact.createdAt))
					: -1;
			comparison = waiting(a) - waiting(b);
		} else if (filters.sort === "status") {
			comparison = collator.compare(
				contactStatusLabels[adminContactStatus(a)],
				contactStatusLabels[adminContactStatus(b)],
			);
		} else comparison = collator.compare(a[filters.sort], b[filters.sort]);
		return comparison * direction || a.id.localeCompare(b.id);
	});
	return sorted;
}
function selectContacts(
	contacts: Contact[],
	filters: ContactSearch,
	now = new Date(),
) {
	const filtered = selectContactRows(contacts, filters, now);
	return {
		filtered,
		...paginateRows(filtered, filters.page, filters.pageSize),
	};
}

function resetContactFilters(filters: ContactSearch): ContactSearch {
	return {
		...filters,
		search: "",
		status: "all",
		reopened: "all",
		closure: "all",
		result: "all",
		store: "all",
		courier: "all",
		page: 1,
	};
}
export { selectContacts, selectContactRows, resetContactFilters };
