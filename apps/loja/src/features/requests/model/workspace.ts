import type { Contact } from "@chama/domain";

type WorkspaceView = { kind: "compose" } | { kind: "contact"; id: string };

function initialWorkspaceView(contacts: Contact[]): WorkspaceView {
	const first = [...contacts]
		.filter((contact) => contact.status !== "closed")
		.sort(
			(a, b) =>
				Number(b.status === "awaiting_store") -
					Number(a.status === "awaiting_store") ||
				b.createdAt.localeCompare(a.createdAt),
		)[0];
	return first ? { kind: "contact", id: first.id } : { kind: "compose" };
}

function selectedContact(contacts: Contact[], view: WorkspaceView) {
	return view.kind === "contact"
		? contacts.find((contact) => contact.id === view.id)
		: undefined;
}

export { initialWorkspaceView, selectedContact };
export type { WorkspaceView };
