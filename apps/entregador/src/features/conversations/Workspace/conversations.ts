import type { Contact } from "@chama/domain";
export function indexConversations(contacts: Contact[]) {
	const byId = new Map<string, Contact>();
	const pending: Contact[] = [],
		history: Contact[] = [];
	for (const contact of contacts) {
		byId.set(contact.id, contact);
		(contact.status === "pending" ? pending : history).push(contact);
	}
	pending.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
	history.sort((a, b) =>
		(b.courierConfirmedAt ?? b.closedAt ?? b.createdAt).localeCompare(
			a.courierConfirmedAt ?? a.closedAt ?? a.createdAt,
		),
	);
	return { byId, pending, history };
}
export function oldestPending(contacts: Contact[], excluding: string) {
	let oldest: Contact | undefined;
	for (const contact of contacts)
		if (
			contact.id !== excluding &&
			contact.status === "pending" &&
			(!oldest || contact.createdAt < oldest.createdAt)
		)
			oldest = contact;
	return oldest;
}
