import {
	ContactRouteSearchSchema,
	ContactSearchSchema,
} from "../schemas/search";

function resolveContactFilters(search: Record<string, unknown>) {
	const route = ContactRouteSearchSchema.parse(search);
	const reopenedStatus =
		route.reopened === "yes" &&
		(route.status === "all" ||
			route.status === "pending" ||
			route.status === "reopened");
	return ContactSearchSchema.parse({
		...route,
		...(reopenedStatus ? { status: "reopened", reopened: "all" } : {}),
		pageSize: route.pageSize ?? 10,
	});
}
export { resolveContactFilters };
