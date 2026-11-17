import { z } from "zod";

const DirectorySortSchema = z.enum([
	"name",
	"phone",
	"related",
	"availability",
	"total",
	"pending",
	"attended",
	"dismissed",
]);
const DirectorySearchSchema = z.object({
	search: z.string().catch(""),
	hidden: z.string().catch(""),
	store: z.string().catch("all"),
	courier: z.string().catch("all"),
	availability: z.enum(["all", "available", "paused"]).catch("all"),
	period: z.enum(["today", "7d", "30d", "all"]).catch("today"),
	sort: DirectorySortSchema.catch("name"),
	direction: z.enum(["asc", "desc"]).catch("asc"),
	page: z.coerce
		.number()
		.int()
		.positive()
		.max(Number.MAX_SAFE_INTEGER)
		.catch(1),
	pageSize: z.coerce
		.number()
		.pipe(z.union([z.literal(10), z.literal(25), z.literal(50)]))
		.catch(10),
});
type DirectorySearch = z.infer<typeof DirectorySearchSchema>;
function resolveDirectorySearch(raw: Record<string, unknown>) {
	return DirectorySearchSchema.parse({
		...raw,
		direction: DirectorySortSchema.safeParse(raw.sort).success
			? raw.direction
			: "asc",
	});
}
export { DirectorySearchSchema, resolveDirectorySearch };
export type { DirectorySearch };
