import type { Contact } from "@chama/domain";

function pendingContacts(contacts: Contact[]) {
	return contacts
		.filter((contact) => contact.status === "pending")
		.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
export { pendingContacts };
