import { AdminOperationProvider } from "@chama/data";
import { LocalAdminOperationService } from "@chama/demo";
import { ToastProvider } from "@chama/ui/composites";
import { type ReactNode, useState } from "react";
import { AdminSearchSchema } from "../search";
import { ContactRuntimeProvider } from "./ContactRuntimeProvider";
import { TablePreferencesProvider } from "./TablePreferencesProvider";

function AppProviders({ children }: { children: ReactNode }) {
	const { settingsScenario } = AdminSearchSchema.parse(
		Object.fromEntries(new URLSearchParams(location.search)),
	);
	const [service] = useState(
		() => new LocalAdminOperationService(settingsScenario),
	);
	return (
		<ContactRuntimeProvider>
			<ToastProvider>
				<AdminOperationProvider service={service}>
					<TablePreferencesProvider>{children}</TablePreferencesProvider>
				</AdminOperationProvider>
			</ToastProvider>
		</ContactRuntimeProvider>
	);
}
export { AppProviders };
