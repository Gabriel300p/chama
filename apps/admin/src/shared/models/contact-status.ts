import type { Contact } from "@chama/domain";

const contactStatusLabels: Record<Contact["status"], string> = {
	pending: "Aguardando retorno",
	awaiting_store: "Aguardando loja",
	closed: "Encerrada",
};

export { contactStatusLabels };
