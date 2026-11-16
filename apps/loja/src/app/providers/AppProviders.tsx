import { DemoProvider } from "@chama/demo";
import type { ReactNode } from "react";
import { RequesterSearchSchema } from "../../features/requests";
import { RequesterSessionProvider } from "./RequesterSessionProvider";

function AppProviders({ children }: { children: ReactNode }) {
	const search = RequesterSearchSchema.parse(
		Object.fromEntries(new URLSearchParams(location.search)),
	);
	return (
		<DemoProvider scenario={search.scenario}>
			<RequesterSessionProvider>{children}</RequesterSessionProvider>
		</DemoProvider>
	);
}
export { AppProviders };
