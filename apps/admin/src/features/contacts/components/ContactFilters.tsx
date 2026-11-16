import { Participants } from "@chama/domain";
import {
	CrudTableFilters,
	FunnelFilter,
	TextFilter,
} from "@chama/ui/composites";
import {
	CalendarIcon,
	CheckCircleIcon,
	StorefrontIcon,
	UserIcon,
} from "@phosphor-icons/react";
import { type ContactSearch, ContactSearchSchema } from "../schemas/search";

function ContactFilters({
	filters,
	update,
	clear,
}: {
	filters: ContactSearch;
	update: (patch: Partial<ContactSearch>) => void;
	clear: () => void;
	active: boolean;
}) {
	const chips = [
		...(filters.search.trim()
			? [
					{
						id: "search",
						label: `Busca: ${filters.search.trim()}`,
						onRemove: () => update({ search: "" }),
					},
				]
			: []),
		...(filters.status !== "all"
			? [
					{
						id: "status",
						label:
							filters.status === "pending"
								? "Aguardando retorno"
								: "Conversa confirmada",
						onRemove: () => update({ status: "all" }),
					},
				]
			: []),
		...(filters.store !== "all"
			? [
					{
						id: "store",
						label:
							Participants.find((p) => p.id === filters.store)?.store ??
							filters.store,
						onRemove: () => update({ store: "all" }),
					},
				]
			: []),
		...(filters.courier !== "all"
			? [
					{
						id: "courier",
						label:
							Participants.find((p) => p.courierId === filters.courier)
								?.courier ?? filters.courier,
						onRemove: () => update({ courier: "all" }),
					},
				]
			: []),
	].map((chip) => ({ ...chip, removeLabel: `Remover filtro: ${chip.label}` }));
	const controls = [
		{
			key: "status",
			title: "Status",
			icon: CheckCircleIcon,
			options: [
				{ value: "pending", label: "Aguardando retorno" },
				{ value: "attended", label: "Conversa confirmada" },
			],
		},
		{
			key: "store",
			title: "Loja",
			icon: StorefrontIcon,
			options: Participants.map((p) => ({ value: p.id, label: p.store })),
		},
		{
			key: "courier",
			title: "Entregador",
			icon: UserIcon,
			options: [
				...new Map(Participants.map((p) => [p.courierId, p])).values(),
			].map((p) => ({
				value: p.courierId,
				label: p.courier,
			})),
		},
		{
			key: "period",
			title: "Período de criação",
			icon: CalendarIcon,
			options: [
				{ value: "today", label: "Hoje" },
				{ value: "7d", label: "7 dias" },
				{ value: "30d", label: "30 dias" },
			],
		},
	] as const;
	return (
		<div className="p-5 sm:p-6">
			<CrudTableFilters
				chips={chips}
				hasActiveFilters={chips.length > 0}
				onReset={clear}
				resetLabel="Limpar filtros"
				search={
					<TextFilter
						value={filters.search}
						onChange={(search) => update({ search })}
						placeholder="Buscar referência do pedido"
						aria-label="Buscar referência"
						clearLabel="Limpar busca"
						className="w-full sm:w-80"
					/>
				}
			>
				{controls.map(({ key, title, icon: Icon, options }) => (
					<FunnelFilter
						key={key}
						title={title}
						icon={<Icon aria-hidden="true" />}
						options={[...options]}
						value={filters[key] === "all" ? [] : [filters[key]]}
						selectionMode="single"
						onChange={(values) => {
							const value = typeof values[0] === "string" ? values[0] : "all";
							update({ [key]: ContactSearchSchema.shape[key].parse(value) });
						}}
						placeholder={`Buscar ${title.toLocaleLowerCase("pt-BR")}…`}
						emptyLabel="Nenhuma opção encontrada"
						clearLabel={`Limpar ${title.toLocaleLowerCase("pt-BR")}`}
						selectedCountLabel={(count) => `${count} selecionados`}
					/>
				))}
			</CrudTableFilters>
		</div>
	);
}
export { ContactFilters };
