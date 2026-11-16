import { AdminOperationProvider, ContactProvider } from "@chama/data";
import {
	DemoProvider,
	type DemoScenario,
	LocalAdminOperationService,
} from "@chama/demo";
import { HttpContactService } from "@chama/transport";
import { type ReactNode, useState } from "react";

const scenarios: DemoScenario[] = [
	"normal",
	"empty",
	"loading",
	"error",
	"incoming",
	"long",
];
function ContactRuntimeProvider({ children }: { children: ReactNode }) {
	const [runtime] = useState(() => {
		const selected = new URLSearchParams(location.search).get("scenario");
		return {
			scenario: scenarios.find((value) => value === selected),
			service: new HttpContactService("/api"),
			local: new LocalAdminOperationService(),
		};
	});
	const content = (
		<AdminOperationProvider
			service={runtime.scenario ? runtime.local : runtime.service}
		>
			{children}
		</AdminOperationProvider>
	);
	return runtime.scenario ? (
		<DemoProvider scenario={runtime.scenario}>{content}</DemoProvider>
	) : (
		<ContactProvider service={runtime.service}>{content}</ContactProvider>
	);
}
export { ContactRuntimeProvider };
