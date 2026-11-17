import { AdminOperationProvider } from "@chama/data";
import {
	DemoProvider,
	type DemoScenario,
	LocalAdminOperationService,
} from "@chama/demo";
import { type ReactNode, useState } from "react";
export default function ScenarioRuntime({
	scenario,
	children,
}: {
	scenario: DemoScenario;
	children: ReactNode;
}) {
	const [service] = useState(() => new LocalAdminOperationService());
	return (
		<DemoProvider scenario={scenario}>
			<AdminOperationProvider service={service}>
				{children}
			</AdminOperationProvider>
		</DemoProvider>
	);
}
