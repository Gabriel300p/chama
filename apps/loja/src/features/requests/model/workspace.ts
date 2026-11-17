import type { Contact } from "@chama/domain";

type WorkspaceView = { kind: "compose" } | { kind: "contact"; id: string };

function initialWorkspaceView(contacts: Contact[]): WorkspaceView {
	let first: Contact | undefined;
	for (const contact of contacts) {
		if (
			contact.status === "pending" &&
			(!first || contact.createdAt > first.createdAt)
		)
			first = contact;
	}
	return first ? { kind: "contact", id: first.id } : { kind: "compose" };
}

function selectedContact(contacts: Contact[], view: WorkspaceView) {
	return view.kind === "contact"
		? contacts.find((contact) => contact.id === view.id)
		: undefined;
}

export { initialWorkspaceView, selectedContact };
export type { WorkspaceView };
