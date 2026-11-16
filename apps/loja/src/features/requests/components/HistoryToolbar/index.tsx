import { Input, Select } from "@chama/ui/primitives";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import {
	type RequesterSearch,
	RequesterSearchSchema,
} from "../../schemas/search";
import { RequestStyles } from "../../styles";

function HistoryToolbar({
	value,
	update,
}: {
	value: RequesterSearch;
	update: (patch: Partial<RequesterSearch>) => void;
}) {
	return (
		<div className={RequestStyles.historyToolbar}>
			<Input
				variant="filled"
				aria-label="Buscar referência"
				placeholder="Buscar referência…"
				leftIcon={<MagnifyingGlassIcon size={20} />}
				value={value.search}
				onChange={(event) => update({ search: event.target.value })}
			/>
			<Select
				aria-label="Situação"
				value={value.status}
				onChange={(event) =>
					update({
						status: RequesterSearchSchema.shape.status.parse(
							event.target.value,
						),
					})
				}
			>
				<option value="all">Todos os contatos</option>
				<option value="pending">Aguardando retorno</option>
				<option value="attended">Conversas confirmadas</option>
			</Select>
		</div>
	);
}
export { HistoryToolbar };
