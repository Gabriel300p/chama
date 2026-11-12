import { createFileRoute } from "@tanstack/react-router";
import { filterSchema } from "#/domain/chama/schema";
import { AdminPage } from "#/presentation/flows/contacts/pages/AdminPage";

const Route = createFileRoute("/admin")({
	validateSearch: filterSchema,
	component: AdminPage,
});

export { Route };
