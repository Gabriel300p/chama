import { z } from "zod";
import {
	DEFAULT_TABLE_PREFERENCES,
	type TablePreferences,
	tablePreferencesSchema,
} from "./schema";

const TABLE_PREFERENCES_KEY = "chama.admin.table-preferences.v1";
const storedPreferencesSchema = z.object({
	version: z.literal(1),
	table: tablePreferencesSchema,
});
function readTablePreferences(
	storage: Pick<Storage, "getItem">,
): TablePreferences {
	try {
		const raw = storage.getItem(TABLE_PREFERENCES_KEY);
		if (!raw) return DEFAULT_TABLE_PREFERENCES;
		const result = storedPreferencesSchema.safeParse(JSON.parse(raw));
		return result.success ? result.data.table : DEFAULT_TABLE_PREFERENCES;
	} catch {
		return DEFAULT_TABLE_PREFERENCES;
	}
}
function writeTablePreferences(
	storage: Pick<Storage, "setItem">,
	value: TablePreferences,
) {
	const table = tablePreferencesSchema.parse(value);
	storage.setItem(TABLE_PREFERENCES_KEY, JSON.stringify({ version: 1, table }));
	return table;
}
export { TABLE_PREFERENCES_KEY, readTablePreferences, writeTablePreferences };
