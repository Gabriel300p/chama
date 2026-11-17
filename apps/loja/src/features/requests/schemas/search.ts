import { z } from "zod";

const OptionalColumnSchema = z.enum(["message", "status", "createdAt"]);
const SortSchema = z.enum(["createdAt", "reference", "status"]);
const RequesterSearchSchema = z.object({
	participant: z.enum(["esquina", "central", "jardim"]).catch("esquina"),
	scenario: z
		.enum(["normal", "empty", "loading", "error", "incoming", "long"])
		.optional()
		.catch(undefined),
	search: z.string().catch(""),
	status: z.enum(["all", "pending", "awaiting_store", "closed"]).catch("all"),
	page: z.coerce.number().int().positive().catch(1),
	period: z.enum(["all", "today", "7d", "30d"]).catch("all"),
	sort: SortSchema.catch("createdAt"),
	direction: z.enum(["asc", "desc"]).catch("desc"),
	pageSize: z.coerce
		.number()
		.pipe(z.union([z.literal(10), z.literal(25), z.literal(50)]))
		.catch(10),
	hidden: z
		.string()
		.catch("")
		.transform((value) =>
			[
				...new Set(
					value
						.split(",")
						.filter((id) => OptionalColumnSchema.safeParse(id).success),
				),
			]
				.sort()
				.join(","),
		),
});
type RequesterSearch = z.infer<typeof RequesterSearchSchema>;
export { RequesterSearchSchema, OptionalColumnSchema, SortSchema };
export type { RequesterSearch };
