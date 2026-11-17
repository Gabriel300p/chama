import { AdminOperationProvider, ContactProvider } from "@chama/data";
import type { DemoScenario } from "@chama/demo";
import { HttpContactService } from "@chama/transport";
import { lazy, type ReactNode, Suspense, useState } from "react";
import { WorkspaceSkeleton } from "../../features/conversations/WorkspaceSkeleton/WorkspaceSkeleton";

const ScenarioRuntime = lazy(() => import("./ScenarioRuntime"));
const scenarios: DemoScenario[] = [
	"normal",
	"empty",
	"loading",
	"error",
	"incoming",
	"long",
];
function ContactRuntimeProvider({ children }: { children: ReactNode }) {
	const [runtime] = useState(() => ({
		scenario: scenarios.find(
			(value) => value === new URLSearchParams(location.search).get("scenario"),
		),
		service: new HttpContactService("/api"),
	}));
	if (runtime.scenario)
		return (
			<Suspense fallback={<WorkspaceSkeleton shared={false} />}>
				<ScenarioRuntime scenario={runtime.scenario}>
					{children}
				</ScenarioRuntime>
			</Suspense>
		);
	return (
		<ContactProvider service={runtime.service}>
			<AdminOperationProvider service={runtime.service}>
				{children}
			</AdminOperationProvider>
		</ContactProvider>
	);
}
export { ContactRuntimeProvider };
