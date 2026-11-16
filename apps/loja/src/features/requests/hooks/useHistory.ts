import type { Contact } from "@chama/domain";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { type RequesterSearch, RequesterSearchSchema } from "../schemas/search";

function useHistory(contacts: Contact[]) {
	const value = RequesterSearchSchema.parse(useSearch({ strict: false }));
	const navigate = useNavigate();
	const update = (patch: Partial<RequesterSearch>) =>
		void navigate({
			to: "/contatos",
			search: { ...value, page: 1, ...patch },
			resetScroll: false,
		});
	const rows = contacts
		.filter(
			(contact) =>
				(value.status === "all" || contact.status === value.status) &&
				contact.reference
					.toLowerCase()
					.includes(value.search.trim().toLowerCase()),
		)
		.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
	const page = Math.min(value.page, Math.max(1, Math.ceil(rows.length / 10)));
	return {
		value,
		update,
		rows,
		page,
		visible: rows.slice((page - 1) * 10, page * 10),
	};
}
export { useHistory };
