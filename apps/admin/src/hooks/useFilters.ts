import { appPathname } from "@chama/config/navigation";
import { type Contact, contactsInPeriod } from "@chama/domain";
import { useNavigate, useRouterState, useSearch } from "@tanstack/react-router";
import { z } from "zod";

const FilterSchema = z.object({
	view: z
		.enum(["overview", "contacts", "activity"])
		.optional()
		.catch(undefined),
	search: z.string().catch(""),
	status: z.enum(["all", "pending", "attended"]).catch("all"),
	store: z.string().catch("all"),
	courier: z.string().catch("all"),
	period: z.enum(["today", "7d", "30d"]).catch("today"),
	page: z.coerce.number().int().positive().catch(1),
});
type Filters = z.infer<typeof FilterSchema>;
function useFilters(contacts: Contact[]) {
	const raw = useSearch({ strict: false });
	const filters = FilterSchema.parse(raw);
	const navigate = useNavigate();
	const path = useRouterState({
		select: (s) => appPathname(s.location.pathname),
	});
	const view: "overview" | "contacts" | "activity" =
		path === "/contatos"
			? "contacts"
			: path === "/atividade"
				? "activity"
				: "overview";
	const update = (patch: Partial<Filters>) =>
		void navigate({
			to: path,
			search: { ...raw, ...filters, page: 1, ...patch },
			resetScroll: false,
		});
	const periodContacts = contactsInPeriod(contacts, filters.period);
	const visible = periodContacts
		.filter(
			(c) =>
				(filters.status === "all" || c.status === filters.status) &&
				(filters.store === "all" || c.storeId === filters.store) &&
				(filters.courier === "all" || c.courierId === filters.courier) &&
				c.reference
					.toLocaleLowerCase()
					.includes(filters.search.trim().toLocaleLowerCase()),
		)
		.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
	const active =
		Boolean(filters.search) ||
		filters.status !== "all" ||
		filters.store !== "all" ||
		filters.courier !== "all";
	return {
		filters,
		view,
		visible,
		periodContacts,
		update,
		active,
		clear: () =>
			update({ search: "", status: "all", store: "all", courier: "all" }),
	};
}
export { useFilters, FilterSchema };
export type { Filters };
