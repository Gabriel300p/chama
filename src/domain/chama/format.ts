import type { RequestFilters } from "./schema";
import type { ContactRequest } from "./types";

const DateFormatter = new Intl.DateTimeFormat("pt-BR", {
	day: "2-digit",
	month: "short",
	hour: "2-digit",
	minute: "2-digit",
});

function formatDate(value: string) {
	return DateFormatter.format(new Date(value));
}

function formatPhone(value: string) {
	if (value.length === 11)
		return `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
	return `(${value.slice(0, 2)}) ${value.slice(2, 6)}-${value.slice(6)}`;
}

function filterRequests(
	requests: readonly ContactRequest[],
	filters: RequestFilters,
	now = new Date(),
) {
	const search = filters.busca.trim().toLocaleLowerCase("pt-BR");
	return requests.filter((request) => {
		const matchesStatus =
			filters.status === "todos" || request.status === filters.status;
		const matchesSearch = [
			request.reference,
			request.contactName,
			request.storeName,
			request.code,
		].some((value) => value.toLocaleLowerCase("pt-BR").includes(search));
		const matchesDate =
			filters.periodo === "todos" ||
			new Date(request.createdAt).toDateString() === now.toDateString();
		return matchesStatus && matchesSearch && matchesDate;
	});
}

export { filterRequests, formatDate, formatPhone };
