import { useNavigate, useSearch } from "@tanstack/react-router";
import { resetContactFilters } from "../models/contacts";
import { resolveContactFilters } from "../models/resolve-filters";
import type { ContactSearch } from "../schemas/search";

function useContactFilters() {
	const raw = useSearch({ strict: false });
	const filters = resolveContactFilters(raw);
	const navigate = useNavigate();
	const update = (patch: Partial<ContactSearch>) =>
		void navigate({
			to: "/contatos",
			search: { ...raw, ...filters, page: 1, ...patch },
			resetScroll: false,
			replace: patch.search !== undefined,
		});
	return {
		filters,
		update,
		clear: () => update(resetContactFilters(filters)),
		active: Boolean(
			filters.search ||
				filters.result !== "all" ||
				filters.closure !== "all" ||
				filters.reopened === "yes" ||
				filters.status !== "all" ||
				filters.store !== "all" ||
				filters.courier !== "all",
		),
	};
}
export { useContactFilters };
