import { z } from "zod";
import { contactHidden } from "../models/columns";

const ContactSearchSchema = z.object({
	search: z.string().catch(""),
	hidden: z.string().catch("").transform(contactHidden),
	status: z
		.enum(["all", "pending", "awaiting_store", "closed", "reopened"])
		.catch("all"),
	result: z.enum(["all", "informed", "dismissed"]).catch("all"),
	closure: z
		.enum([
			"all",
			"store_confirmed",
			"automatic",
			"store_dismissed",
			"legacy_attended",
			"legacy_dismissed",
		])
		.catch("all"),
	reopened: z.enum(["all", "yes"]).catch("all"),
	store: z.string().catch("all"),
	courier: z.string().catch("all"),
	period: z.enum(["today", "7d", "30d", "all"]).catch("today"),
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
	sort: z
		.enum(["createdAt", "reference", "store", "courier", "status", "waiting"])
		.catch("createdAt"),
	direction: z.enum(["asc", "desc"]).catch("desc"),
});
// Keep the input optional; the query uses ten rows when no size is supplied.
const ContactRouteSearchSchema = ContactSearchSchema.extend({
	pageSize: z.coerce
		.number()
		.pipe(z.union([z.literal(10), z.literal(25), z.literal(50)]))
		.optional()
		.catch(undefined),
});
type ContactSearch = z.infer<typeof ContactSearchSchema>;
export { ContactSearchSchema, ContactRouteSearchSchema };
export type { ContactSearch };
