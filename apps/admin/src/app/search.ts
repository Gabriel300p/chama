import { z } from "zod";
import { ContactRouteSearchSchema } from "../features/contacts";

const AdminSearchSchema = ContactRouteSearchSchema.extend({
	section: z.enum(["operation", "table"]).optional().catch(undefined),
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
