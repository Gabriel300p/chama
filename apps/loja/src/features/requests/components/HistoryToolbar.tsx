import {
	type CrudTableFilterChip,
	CrudTableFilters,
	Funnel,
	TextFilter,
} from "@chama/ui/composites";
import { CalendarBlankIcon, CircleHalfIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { PeriodLabels } from "../model/history";
import { type RequesterSearch, RequesterSearchSchema } from "../schemas/search";

function HistoryToolbar({
	value,
	update,
	clear,
	actions,
}: {
	value: RequesterSearch;
	update: (patch: Partial<RequesterSearch>) => void;
	clear: () => void;
	actions: ReactNode;
}) {
	const chips: CrudTableFilterChip[] = [];
	if (value.search.trim())
		chips.push({
			id: "search",
			label: `Busca: ${value.search.trim()}`,
			removeLabel: "Remover filtro de busca",
			onRemove: () => update({ search: "" }),
		});
	if (value.status !== "all")
		chips.push({
			id: "status",
			label:
				value.status === "pending"
					? "Aguardando retorno"
					: "Conversas confirmadas",
			removeLabel: "Remover filtro de situação",
			onRemove: () => update({ status: "all" }),
		});
	if (value.period !== "all")
		chips.push({
			id: "period",
			label: PeriodLabels[value.period],
			removeLabel: "Remover filtro de período",
			onRemove: () => update({ period: "all" }),
		});
	return (
		<section aria-label="Filtros do histórico">
			<CrudTableFilters
				inlineActions
				actions={actions}
				chips={chips}
				hasActiveFilters={chips.length > 0}
				onReset={clear}
				resetLabel="Limpar filtros"
				search={
					<TextFilter
						value={value.search}
						aria-label="Buscar pedido ou mensagem"
						placeholder="Pedido ou trecho da mensagem…"
						clearLabel="Limpar busca"
						className="w-full sm:w-80"
						onChange={(search) => update({ search })}
					/>
				}
			>
				<Funnel
					title="Situação"
					className="gap-1 px-2 text-xs has-[>svg]:px-2 sm:gap-2 sm:px-5 sm:text-sm sm:has-[>svg]:px-5"
					icon={
						<CircleHalfIcon className="hidden sm:block" aria-hidden="true" />
					}
					selectionMode="single"
					placeholder="Buscar situação…"
					emptyLabel="Nenhuma situação encontrada"
					clearLabel="Limpar situação"
					value={value.status === "all" ? [] : [value.status]}
					onChange={(selected) =>
						update({
							status: RequesterSearchSchema.shape.status.parse(
								selected[0] ?? "all",
							),
						})
					}
					options={[
						{ value: "pending", label: "Aguardando retorno" },
						{ value: "attended", label: "Retornos informados" },
						{ value: "dismissed", label: "Dispensados" },
					]}
				/>
				<Funnel
					title="Período"
					className="gap-1 px-2 text-xs has-[>svg]:px-2 sm:gap-2 sm:px-5 sm:text-sm sm:has-[>svg]:px-5"
					icon={
						<CalendarBlankIcon className="hidden sm:block" aria-hidden="true" />
					}
					selectionMode="single"
					placeholder="Buscar período…"
					emptyLabel="Nenhum período encontrado"
					clearLabel="Limpar período"
					value={value.period === "all" ? [] : [value.period]}
					onChange={(selected) =>
						update({
							period: RequesterSearchSchema.shape.period.parse(
								selected[0] ?? "all",
							),
						})
					}
					options={Object.entries(PeriodLabels)
						.filter(([key]) => key !== "all")
						.map(([value, label]) => ({ value, label }))}
				/>
			</CrudTableFilters>
		</section>
	);
}
export { HistoryToolbar };
