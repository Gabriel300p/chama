import {
	type FilterChip,
	FilterToolbar,
	SelectFilter,
	TextFilter,
} from "@chama/ui/composites";
import { PeriodLabels } from "../../model/history";
import {
	type RequesterSearch,
	RequesterSearchSchema,
} from "../../schemas/search";

function HistoryToolbar({
	value,
	update,
	clear,
}: {
	value: RequesterSearch;
	update: (patch: Partial<RequesterSearch>) => void;
	clear: () => void;
}) {
	const chips: FilterChip[] = [];
	if (value.search.trim())
		chips.push({
			id: "search",
			label: `Busca: ${value.search.trim()}`,
			onRemove: () => update({ search: "" }),
		});
	if (value.status !== "all")
		chips.push({
			id: "status",
			label:
				value.status === "pending"
					? "Aguardando retorno"
					: "Conversas confirmadas",
			onRemove: () => update({ status: "all" }),
		});
	if (value.period !== "all")
		chips.push({
			id: "period",
			label: PeriodLabels[value.period],
			onRemove: () => update({ period: "all" }),
		});
	return (
		<FilterToolbar chips={chips} onReset={clear}>
			<TextFilter
				value={value.search}
				label="Buscar pedido ou mensagem"
				placeholder="Pedido ou trecho da mensagem…"
				onChange={(search) => update({ search })}
			/>
			<SelectFilter
				label="Situação"
				value={value.status}
				onChange={(status) =>
					update({ status: RequesterSearchSchema.shape.status.parse(status) })
				}
				options={[
					{ value: "all", label: "Todos os contatos" },
					{ value: "pending", label: "Aguardando retorno" },
					{ value: "attended", label: "Conversas confirmadas" },
				]}
			/>
			<SelectFilter
				label="Período"
				value={value.period}
				onChange={(period) =>
					update({ period: RequesterSearchSchema.shape.period.parse(period) })
				}
				options={Object.entries(PeriodLabels).map(([value, label]) => ({
					value,
					label,
				}))}
			/>
		</FilterToolbar>
	);
}
export { HistoryToolbar };
