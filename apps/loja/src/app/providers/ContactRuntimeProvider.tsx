import { ContactProvider } from "@chama/data";
import { DemoProvider, type DemoScenario } from "@chama/demo";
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
			service: new HttpContactService(
				"/api",
				import.meta.env.VITE_PUBLIC_DEMO === "true",
			),
		};
	});
	return runtime.scenario ? (
		<DemoProvider scenario={runtime.scenario}>{children}</DemoProvider>
	) : (
		<ContactProvider service={runtime.service}>{children}</ContactProvider>
	);
}
export { ContactRuntimeProvider };
