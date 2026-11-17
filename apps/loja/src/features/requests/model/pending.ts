import type { Contact } from "@chama/domain";

function pendingContacts(contacts: Contact[]) {
	return contacts
		.filter((contact) => contact.status !== "closed")
		.sort(
			(a, b) =>
				Number(b.status === "awaiting_store") -
					Number(a.status === "awaiting_store") ||
				b.createdAt.localeCompare(a.createdAt),
		);
}
export { pendingContacts };
