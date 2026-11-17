import {
	type AdminOperationSettings,
	type Contact,
	contactsInPeriod,
	type Participant,
	type StoreAvailability,
} from "@chama/domain";
import { paginateRows } from "../../../shared/models/pagination";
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
	dismissed: number;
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
		{ id: "attended", label: "Retornos informados" },
		{ id: "dismissed", label: "Dispensados" },
	];
}
type DirectoryCriteria = Omit<DirectorySearch, "page" | "pageSize" | "hidden">;
function selectDirectoryRows(
	participants: Participant[],
	contacts: Contact[],
	settings: AdminOperationSettings | undefined,
	kind: DirectoryKind,
	filters: DirectoryCriteria,
	now = new Date(),
) {
	const groups = new Map<string, Participant[]>();
	for (const pair of participants) {
		const id = kind === "stores" ? pair.id : pair.courierId;
		const group = groups.get(id);
		if (group) group.push(pair);
		else groups.set(id, [pair]);
	}
	const counts = new Map<
		string,
		{ total: number; pending: number; attended: number; dismissed: number }
	>();
	const selected =
		filters.period === "all"
			? contacts
			: contactsInPeriod(contacts, filters.period, now);
	for (const contact of selected) {
		const id = kind === "stores" ? contact.storeId : contact.courierId;
		const count = counts.get(id) ?? {
			total: 0,
			pending: 0,
			attended: 0,
			dismissed: 0,
		};
		count.total += 1;
		if (contact.status === "pending") count.pending += 1;
		if (contact.courierConfirmedAt) count.attended += 1;
		if (
			contact.closureKind === "store_dismissed" ||
			contact.closureKind === "legacy_dismissed"
		)
			count.dismissed += 1;
		counts.set(id, count);
	}
	const availability = new Map(
		settings?.stores.map((store) => [store.storeId, store]),
	);
	const rows: DirectoryRow[] = Array.from(groups, ([id, pairs]) => {
		const first = pairs[0];
		return {
			id,
			name: kind === "stores" ? first.store : first.courier,
			phone: kind === "stores" ? first.phone : first.internalPhone,
			related: pairs.map((pair) => ({
				id: kind === "stores" ? pair.courierId : pair.id,
				name: kind === "stores" ? pair.courier : pair.store,
			})),
			availability: kind === "stores" ? availability.get(id) : undefined,
			...(counts.get(id) ?? {
				total: 0,
				pending: 0,
				attended: 0,
				dismissed: 0,
			}),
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
			dismissed: sum.dismissed + row.dismissed,
		}),
		{ total: 0, pending: 0, attended: 0, dismissed: 0 },
	);
	return { all: filtered, metrics };
}
function selectDirectory(
	participants: Participant[],
	contacts: Contact[],
	settings: AdminOperationSettings | undefined,
	kind: DirectoryKind,
	filters: DirectorySearch,
	now = new Date(),
) {
	const result = selectDirectoryRows(
		participants,
		contacts,
		settings,
		kind,
		filters,
		now,
	);
	const { page, rows } = paginateRows(
		result.all,
		filters.page,
		filters.pageSize,
	);
	return { ...result, page, rows };
}

export { directoryColumns, selectDirectory, selectDirectoryRows };
export type { DirectoryKind, DirectoryRow };
