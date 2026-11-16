import type { Contact } from "@chama/domain";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { useEffect } from "react";
import { selectHistory } from "../model/history";
import { type RequesterSearch, RequesterSearchSchema } from "../schemas/search";

function useHistory(contacts: Contact[]) {
	const value = RequesterSearchSchema.parse(useSearch({ strict: false }));
	const navigate = useNavigate();
	const update = (patch: Partial<RequesterSearch>) => {
		const resetsPage = [
			"search",
			"status",
			"period",
			"sort",
			"direction",
			"pageSize",
		].some((key) => Object.hasOwn(patch, key));
		void navigate({
			to: "/contatos",
			search: RequesterSearchSchema.parse({
				...value,
				...(resetsPage ? { page: 1 } : {}),
				...patch,
			}),
			replace: patch.search !== undefined,
			resetScroll: false,
		});
	};
	const { rows, visible, page } = selectHistory(contacts, value);
	// The URL is external state: repair pages after filtering or store changes.
	useEffect(() => {
		if (value.page !== page)
			void navigate({
				to: "/contatos",
				search: (previous) => ({
					...RequesterSearchSchema.parse(previous),
					page,
				}),
				replace: true,
				resetScroll: false,
			});
	}, [navigate, value.page, page]);
	return {
		value,
		update,
		rows,
		page,
		visible,
		clear: () => update({ search: "", status: "all", period: "all" }),
	};
}
export { useHistory };
