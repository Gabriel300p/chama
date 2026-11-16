import { Funnel } from "../Crud/funnel-filter";

interface FilterOption {
	value: string;
	label: string;
}
/** Compatibility adapter; selection is rendered by the original Funnel. */
function SelectFilter({
	label,
	value,
	options,
	onChange,
}: {
	label: string;
	value: string;
	options: readonly FilterOption[];
	onChange: (value: string) => void;
}) {
	return (
		<Funnel
			title={label}
			value={[value]}
			options={[...options]}
			selectionMode="single"
			placeholder={`Buscar ${label.toLowerCase()}…`}
			emptyLabel="Nenhuma opção encontrada"
			clearLabel="Limpar"
			onChange={(selected) =>
				onChange(String(selected[0] ?? options[0]?.value ?? ""))
			}
		/>
	);
}
export { SelectFilter };
export type { FilterOption };
