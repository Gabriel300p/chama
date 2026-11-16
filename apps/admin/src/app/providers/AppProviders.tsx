import { AdminOperationProvider, ContactProvider } from "@chama/data";
import { DemoProvider, LocalAdminOperationService } from "@chama/demo";
import { HttpContactService } from "@chama/transport";
import { ToastProvider } from "@chama/ui/composites";
import { type ReactNode, useState } from "react";
import { AdminSearchSchema } from "../search";
import { TablePreferencesProvider } from "./TablePreferencesProvider";

function AppProviders({ children }: { children: ReactNode }) {
	const [runtime] = useState(() => {
		const { scenario, settingsScenario } = AdminSearchSchema.parse(
			Object.fromEntries(new URLSearchParams(location.search)),
		);
		return {
			scenario,
			isolated: !!(scenario || settingsScenario),
			local: new LocalAdminOperationService(settingsScenario),
			http: new HttpContactService(
				"/api",
				import.meta.env.VITE_PUBLIC_DEMO === "true",
			),
		};
	});
	const content = (
		<ToastProvider>
			<AdminOperationProvider
				service={runtime.isolated ? runtime.local : runtime.http}
			>
				<TablePreferencesProvider>{children}</TablePreferencesProvider>
			</AdminOperationProvider>
		</ToastProvider>
	);
	return runtime.isolated ? (
		<DemoProvider scenario={runtime.scenario ?? "normal"}>
			{content}
		</DemoProvider>
	) : (
		<ContactProvider service={runtime.http}>{content}</ContactProvider>
	);
}
export { AppProviders };
