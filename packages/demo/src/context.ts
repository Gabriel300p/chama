import { createContext, useContext } from "react";
import type { LocalContactService } from "./service";

const DemoContext = createContext<LocalContactService | null>(null);
function useDemoService() {
	const service = useContext(DemoContext);
	if (!service) throw new Error("DemoProvider ausente");
	return service;
}
export { DemoContext, useDemoService };
