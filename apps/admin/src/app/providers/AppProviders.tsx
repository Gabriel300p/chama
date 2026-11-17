import { AdminOperationProvider, ContactProvider } from "@chama/data";
import { HttpContactService } from "@chama/transport";
import { ToastProvider } from "@chama/ui/composites/toast";
import { lazy, type ReactNode, Suspense, useState } from "react";
import { AdminSearchSchema } from "../search";

const ReviewProviders = lazy(() => import("./ReviewProviders"));
function AppProviders({ children }: { children: ReactNode }) {
	const [runtime] = useState(() => {
		const { scenario, settingsScenario } = AdminSearchSchema.parse(
			Object.fromEntries(new URLSearchParams(location.search)),
		);
		return {
			scenario,
			settingsScenario,
			isolated: !!(scenario || settingsScenario),
			http: new HttpContactService(
				"/api",
				import.meta.env.VITE_PUBLIC_DEMO === "true",
			),
		};
	});
	return (
		<ToastProvider>
			{runtime.isolated ? (
				<Suspense
					fallback={
						<output className="p-6 text-muted-foreground">
							Carregando demonstração…
						</output>
					}
				>
					<ReviewProviders
						scenario={runtime.scenario}
						settingsScenario={runtime.settingsScenario}
					>
						{children}
					</ReviewProviders>
				</Suspense>
			) : (
				<ContactProvider service={runtime.http}>
					<AdminOperationProvider service={runtime.http}>
						{children}
					</AdminOperationProvider>
				</ContactProvider>
			)}
		</ToastProvider>
	);
}
export { AppProviders };
