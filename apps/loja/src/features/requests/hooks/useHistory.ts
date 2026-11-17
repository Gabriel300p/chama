import type { Contact } from "@chama/domain";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { useEffect, useMemo } from "react";
import { paginateHistory, selectHistoryRows } from "../model/history";
import { type RequesterSearch, RequesterSearchSchema } from "../schemas/search";
import { useMinuteClock } from "./useMinuteClock";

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
	const now = useMinuteClock();
	const { search, status, period, sort, direction } = value;
	const cutoff = period === "all" ? 0 : now;
	const rows = useMemo(
		() =>
			selectHistoryRows(
				contacts,
				{ search, status, period, sort, direction },
				new Date(cutoff),
			),
		[contacts, search, status, period, sort, direction, cutoff],
	);
	const { visible, page } = paginateHistory(rows, value.page, value.pageSize);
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
