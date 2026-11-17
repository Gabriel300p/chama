import { type Contact, hasReopened } from "@chama/domain";

type AdminContactStatus = Contact["status"] | "reopened";

const contactStatusLabels: Record<AdminContactStatus, string> = {
	pending: "Aguardando retorno",
	awaiting_store: "Aguardando loja",
	closed: "Encerrada",
	reopened: "Reaberta",
};

function adminContactStatus(contact: Contact): AdminContactStatus {
	return contact.status === "pending" && hasReopened(contact)
		? "reopened"
		: contact.status;
}

export { adminContactStatus, contactStatusLabels };
