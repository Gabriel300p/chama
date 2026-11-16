import type { TablePreferences } from "../../../shared/preferences/schema";
import {
	ContactRouteSearchSchema,
	ContactSearchSchema,
} from "../schemas/search";

function resolveContactFilters(
	search: Record<string, unknown>,
	preferences: TablePreferences,
) {
	const route = ContactRouteSearchSchema.parse(search);
	return ContactSearchSchema.parse({
		...route,
		pageSize: route.pageSize ?? preferences.pageSize,
	});
}
export { resolveContactFilters };
