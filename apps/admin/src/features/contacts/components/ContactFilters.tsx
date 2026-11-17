import { closureLabels, Participants } from "@chama/domain";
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
import type { ReactNode } from "react";
import { type ContactSearch, ContactSearchSchema } from "../schemas/search";

function ContactFilters({
	filters,
	update,
	clear,
	actions,
}: {
	filters: ContactSearch;
	update: (patch: Partial<ContactSearch>) => void;
	clear: () => void;
	active: boolean;
	actions?: ReactNode;
}) {
	const chips = [
		...(filters.result !== "all"
			? [
					{
						id: "result",
						label:
							filters.result === "informed"
								? "Com retorno informado"
								: "Retorno dispensado",
						onRemove: () => update({ result: "all" }),
					},
				]
			: []),
		...(filters.closure !== "all"
			? [
					{
						id: "closure",
						label: closureLabels[filters.closure],
						onRemove: () => update({ closure: "all" }),
					},
				]
			: []),
		...(filters.reopened === "yes"
			? [
					{
						id: "reopened",
						label: "Com reabertura",
						onRemove: () => update({ reopened: "all" }),
					},
				]
			: []),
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
								: filters.status === "closed"
									? "Encerrada"
									: "Aguardando Loja",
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
			key: "result",
			title: "Retorno",
			icon: CheckCircleIcon,
			options: [
				{ value: "informed", label: "Com retorno informado" },
				{ value: "dismissed", label: "Retorno dispensado" },
			],
		},
		{
			key: "closure",
			title: "Encerramento",
			icon: CheckCircleIcon,
			options: Object.entries(closureLabels).map(([value, label]) => ({
				value,
				label,
			})),
		},
		{
			key: "reopened",
			title: "Reabertura",
			icon: CheckCircleIcon,
			options: [{ value: "yes", label: "Com reabertura" }],
		},
		{
			key: "status",
			title: "Status",
			icon: CheckCircleIcon,
			options: [
				{ value: "pending", label: "Aguardando retorno" },
				{ value: "awaiting_store", label: "Aguardando Loja" },
				{ value: "closed", label: "Encerrada" },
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
				...new Map(
					Participants.map((p) => [
						p.courierId,
						{ value: p.courierId, label: p.courier },
					]),
				).values(),
			],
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
				actions={actions}
				chips={chips}
				hasActiveFilters={chips.length > 0}
				onReset={clear}
				resetLabel="Limpar filtros"
				filtersClassName="md:self-end"
				search={
					<div className="w-full sm:w-80">
						<TextFilter
							id="contact-reference-search"
							value={filters.search}
							onChange={(search) => update({ search })}
							placeholder="Pedido ou trecho da mensagem…"
							aria-label="Buscar pedido ou mensagem"
							clearLabel="Limpar busca"
							className="w-full"
						/>
					</div>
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
						className="rounded-xl bg-secondary/60 font-medium hover:bg-secondary"
						contentClassName="max-w-[calc(100vw-32px)] rounded-2xl p-1 shadow-admin-shell"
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
