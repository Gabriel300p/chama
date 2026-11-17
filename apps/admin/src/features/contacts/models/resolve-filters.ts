import {
	ContactRouteSearchSchema,
	ContactSearchSchema,
} from "../schemas/search";

function resolveContactFilters(search: Record<string, unknown>) {
	const route = ContactRouteSearchSchema.parse(search);
	return ContactSearchSchema.parse({
		...route,
		pageSize: route.pageSize ?? 10,
	});
}
export { resolveContactFilters };
