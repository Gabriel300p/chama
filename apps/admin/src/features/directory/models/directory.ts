import {
	type AdminOperationSettings,
	type Contact,
	inPeriod,
	type Participant,
	type StoreAvailability,
} from "@chama/domain";
import type { DirectorySearch } from "../schemas/search";

type DirectoryKind = "stores" | "couriers";
interface DirectoryRow {
	id: string;
	name: string;
	phone: string;
	related: { id: string; name: string }[];
	availability?: StoreAvailability;
	total: number;
	pending: number;
	attended: number;
}
const collator = new Intl.Collator("pt-BR", {
	numeric: true,
	sensitivity: "base",
});
function directoryColumns(
	kind: DirectoryKind,
): { id: DirectorySearch["sort"]; label: string; required?: boolean }[] {
	return [
		{
			id: "name",
			label: kind === "stores" ? "Loja" : "Entregador",
			required: true,
		},
		{
			id: "phone",
			label: kind === "stores" ? "Telefone cadastrado" : "Telefone interno",
		},
		{
			id: "related",
			label: kind === "stores" ? "Entregador vinculado" : "Lojas vinculadas",
		},
		...(kind === "stores"
			? [{ id: "availability" as const, label: "Disponibilidade" }]
			: []),
		{ id: "total", label: "Contatos" },
		{ id: "pending", label: "Aguardando" },
		{ id: "attended", label: "Confirmados" },
	];
}
function selectDirectory(
	participants: Participant[],
	contacts: Contact[],
	settings: AdminOperationSettings | undefined,
	kind: DirectoryKind,
	filters: DirectorySearch,
	now = new Date(),
) {
	const groups = new Map<string, Participant[]>();
	for (const pair of participants) {
		const id = kind === "stores" ? pair.id : pair.courierId;
		const group = groups.get(id);
		if (group) group.push(pair);
		else groups.set(id, [pair]);
	}
	const rows: DirectoryRow[] = Array.from(groups, ([id, pairs]) => {
		const first = pairs[0];
		const selected = contacts.filter(
			(contact) =>
				(kind === "stores"
					? contact.storeId === id
					: contact.courierId === id) &&
				(filters.period === "all" ||
					inPeriod(contact.createdAt, filters.period, now)),
		);
		return {
			id,
			name: kind === "stores" ? first.store : first.courier,
			phone: kind === "stores" ? first.phone : first.internalPhone,
			related: pairs.map((pair) => ({
				id: kind === "stores" ? pair.courierId : pair.id,
				name: kind === "stores" ? pair.courier : pair.store,
			})),
			availability:
				kind === "stores"
					? settings?.stores.find((store) => store.storeId === id)
					: undefined,
			total: selected.length,
			pending: selected.filter((contact) => contact.status === "pending")
				.length,
			attended: selected.filter((contact) => contact.status === "attended")
				.length,
		};
	});
	const term = filters.search.trim().toLocaleLowerCase("pt-BR");
	const exact = kind === "stores" ? filters.store : filters.courier;
	const filtered = rows.filter(
		(row) =>
			(exact === "all" || row.id === exact) &&
			(!term ||
				[
					row.name,
					row.phone,
					row.id,
					...row.related.map((item) => item.name),
				].some((value) => value.toLocaleLowerCase("pt-BR").includes(term)) ||
				(term.replace(/\D/g, "").length >= 3 &&
					row.phone.includes(term.replace(/\D/g, "")))) &&
			(kind !== "stores" ||
				filters.availability === "all" ||
				(row.availability &&
					row.availability.paused === (filters.availability === "paused"))),
	);
	const sortValue = (row: DirectoryRow): string | number =>
		filters.sort === "related"
			? row.related.map((item) => item.name).join(", ")
			: filters.sort === "availability"
				? row.availability
					? row.availability.paused
						? "Pausada"
						: "Disponível"
					: "Não informada"
				: row[filters.sort];
	filtered.sort((a, b) => {
		const av = sortValue(a),
			bv = sortValue(b);
		const comparison =
			typeof av === "number" && typeof bv === "number"
				? av - bv
				: collator.compare(String(av), String(bv));
		return (
			comparison * (filters.direction === "asc" ? 1 : -1) ||
			a.id.localeCompare(b.id)
		);
	});
	const metrics = filtered.reduce(
		(sum, row) => ({
			total: sum.total + row.total,
			pending: sum.pending + row.pending,
			attended: sum.attended + row.attended,
		}),
		{ total: 0, pending: 0, attended: 0 },
	);
	const page = Math.min(
		filters.page,
		Math.max(1, Math.ceil(filtered.length / filters.pageSize)),
	);
	return {
		all: filtered,
		rows: filtered.slice(
			(page - 1) * filters.pageSize,
			page * filters.pageSize,
		),
		page,
		metrics,
	};
}
export { directoryColumns, selectDirectory };
export type { DirectoryKind, DirectoryRow };
