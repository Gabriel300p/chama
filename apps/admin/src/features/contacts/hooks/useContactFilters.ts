import { useNavigate, useSearch } from "@tanstack/react-router";
import { useTablePreferences } from "../../../shared/preferences/context";
import { resetContactFilters } from "../models/contacts";
import { resolveContactFilters } from "../models/resolve-filters";
import type { ContactSearch } from "../schemas/search";

function useContactFilters() {
	const raw = useSearch({ strict: false });
	const { preferences } = useTablePreferences();
	const filters = resolveContactFilters(raw, preferences);
	const navigate = useNavigate();
	const update = (patch: Partial<ContactSearch>) =>
		void navigate({
			to: "/contatos",
			search: { ...raw, ...filters, page: 1, ...patch },
			resetScroll: false,
		});
	return {
		filters,
		update,
		clear: () => update(resetContactFilters(filters)),
		active: Boolean(
			filters.search ||
				filters.status !== "all" ||
				filters.store !== "all" ||
				filters.courier !== "all",
		),
	};
}
export { useContactFilters };
