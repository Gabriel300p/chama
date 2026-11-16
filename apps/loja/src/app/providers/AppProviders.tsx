import { DemoProvider } from "@chama/demo";
import { ToastProvider } from "@chama/ui/composites";
import type { ReactNode } from "react";
import { RequesterSearchSchema } from "../../features/requests";
import { RequesterSessionProvider } from "./RequesterSessionProvider";

function AppProviders({ children }: { children: ReactNode }) {
	const search = RequesterSearchSchema.parse(
		Object.fromEntries(new URLSearchParams(location.search)),
	);
	return (
		<DemoProvider scenario={search.scenario}>
			<ToastProvider>
				<RequesterSessionProvider>{children}</RequesterSessionProvider>
			</ToastProvider>
		</DemoProvider>
	);
}
export { AppProviders };
