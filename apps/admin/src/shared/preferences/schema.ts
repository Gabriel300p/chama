import { z } from "zod";

const pageSizeSchema = z.union([z.literal(10), z.literal(25), z.literal(50)]);
const tablePreferencesSchema = z.object({
	density: z.enum(["comfortable", "compact"]),
	pageSize: pageSizeSchema,
	columns: z.object({
		store: z.boolean(),
		courier: z.boolean(),
		waiting: z.boolean(),
	}),
});
type TablePreferences = z.infer<typeof tablePreferencesSchema>;
const DEFAULT_TABLE_PREFERENCES: TablePreferences = {
	density: "comfortable",
	pageSize: 10,
	columns: { store: true, courier: true, waiting: true },
};
export { pageSizeSchema, tablePreferencesSchema, DEFAULT_TABLE_PREFERENCES };
export type { TablePreferences };
