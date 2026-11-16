import { ToastProvider } from "@chama/ui/composites";
import type { ReactNode } from "react";
import { ContactRuntimeProvider } from "./ContactRuntimeProvider";
import { RequesterSessionProvider } from "./RequesterSessionProvider";

function AppProviders({ children }: { children: ReactNode }) {
	return (
		<ContactRuntimeProvider>
			<ToastProvider>
				<RequesterSessionProvider>{children}</RequesterSessionProvider>
			</ToastProvider>
		</ContactRuntimeProvider>
	);
}
export { AppProviders };
