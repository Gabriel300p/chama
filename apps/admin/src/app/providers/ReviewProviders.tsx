import { AdminOperationProvider } from "@chama/data";
import {
	type AdminSettingsScenario,
	DemoProvider,
	type DemoScenario,
	LocalAdminOperationService,
} from "@chama/demo";
import { type ReactNode, useState } from "react";

function ReviewProviders({
	scenario,
	settingsScenario,
	children,
}: {
	scenario?: DemoScenario;
	settingsScenario?: AdminSettingsScenario;
	children: ReactNode;
}) {
	const [service] = useState(
		() => new LocalAdminOperationService(settingsScenario),
	);
	return (
		<DemoProvider scenario={scenario ?? "normal"}>
			<AdminOperationProvider service={service}>
				{children}
			</AdminOperationProvider>
		</DemoProvider>
	);
}
export default ReviewProviders;
