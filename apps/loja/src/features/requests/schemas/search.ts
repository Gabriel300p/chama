import { z } from "zod";

const RequesterSearchSchema = z.object({
	participant: z.enum(["esquina", "central"]).catch("esquina"),
	scenario: z
		.enum(["normal", "empty", "loading", "error", "incoming", "long"])
		.optional()
		.catch(undefined),
	search: z.string().catch(""),
	status: z.enum(["all", "pending", "attended"]).catch("all"),
	page: z.coerce.number().int().positive().catch(1),
});
type RequesterSearch = z.infer<typeof RequesterSearchSchema>;
export { RequesterSearchSchema };
export type { RequesterSearch };
