import type { ReactNode } from "react";
import { ContactRuntimeProvider } from "./ContactRuntimeProvider";
import { RequesterSessionProvider } from "./RequesterSessionProvider";

function AppProviders({ children }: { children: ReactNode }) {
	return (
		<ContactRuntimeProvider>
			<RequesterSessionProvider>{children}</RequesterSessionProvider>
		</ContactRuntimeProvider>
	);
}
export { AppProviders };
