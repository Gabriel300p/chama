import { createFileRoute } from "@tanstack/react-router";
import { filterSchema } from "#/domain/chama/schema";
import { DeliveryPage } from "#/presentation/flows/contacts/pages/DeliveryPage";

const Route = createFileRoute("/entregador")({
	validateSearch: filterSchema,
	component: DeliveryPage,
});

export { Route };
