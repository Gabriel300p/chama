import { ContactProvider } from "@chama/data";
import { type ReactNode, useState } from "react";
import { DemoContext } from "./context";
import { type DemoScenario, LocalContactService } from "./service";

function DemoProvider({
	children,
	scenario = "normal",
}: {
	children: ReactNode;
	scenario?: DemoScenario;
}) {
	const [service] = useState(() => new LocalContactService(scenario));
	return (
		<DemoContext.Provider value={service}>
			<ContactProvider service={service}>{children}</ContactProvider>
		</DemoContext.Provider>
	);
}
export { DemoProvider };
