import type { z } from "zod";
import { AdminSearchSchema } from "../app/search";

type AdminSearch = z.infer<typeof AdminSearchSchema>;
type ContactDestination = Pick<AdminSearch, "period"> &
	Partial<
		Pick<AdminSearch, "status" | "store" | "courier" | "direction" | "result">
	>;

function runtimeSearch(raw: Record<string, unknown>) {
	return { scenario: raw.scenario, settingsScenario: raw.settingsScenario };
}

function contactsSearch(
	raw: Record<string, unknown>,
	destination: ContactDestination,
) {
	return AdminSearchSchema.parse({
		...runtimeSearch(raw),
		page: 1,
		sort: "createdAt",
		direction: "desc",
		...destination,
	});
}

function entitySearch(
	raw: Record<string, unknown>,
	kind: "stores" | "couriers",
	id: string,
) {
	return AdminSearchSchema.parse({
		...runtimeSearch(raw),
		period: raw.period,
		[kind === "stores" ? "store" : "courier"]: id,
		sort: "name",
		direction: "asc",
	});
}

export { contactsSearch, entitySearch };
