import { z } from "zod";
import { ContactRouteSearchSchema } from "../features/contacts/search";

const AdminSearchSchema = ContactRouteSearchSchema.extend({
	hidden: z.string().catch(""),
	sort: z.string().catch("createdAt"),
	availability: z.enum(["all", "available", "paused"]).catch("all"),
	settingsScenario: z
		.enum(["normal", "read-error", "save-error", "slow"])
		.optional()
		.catch(undefined),
	scenario: z
		.enum(["normal", "empty", "loading", "error", "incoming", "long"])
		.optional()
		.catch(undefined),
	view: z
		.enum(["overview", "contacts", "activity"])
		.optional()
		.catch(undefined),
});
export { AdminSearchSchema };
