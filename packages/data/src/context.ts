import type { ContactConnectionStatus, ContactService } from "@chama/domain";
import { createContext, useContext } from "react";

interface ContactRuntime {
	service: ContactService;
	id: string;
	connection: ContactConnectionStatus;
}
const ContactContext = createContext<ContactRuntime | null>(null);
function useContactRuntime() {
	const runtime = useContext(ContactContext);
	if (!runtime) throw new Error("ContactProvider ausente");
	return runtime;
}
export { ContactContext, useContactRuntime };
