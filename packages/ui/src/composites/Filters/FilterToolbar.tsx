import type { ReactNode } from "react";
import { CrudTableFilters } from "../Crud/crud-table-filters";

interface FilterChip {
	id: string;
	label: string;
	onRemove: () => void;
}
/** Compatibility alias of the B-Boss composition. */
function FilterToolbar({
	children,
	chips = [],
	onReset,
}: {
	children: ReactNode;
	chips?: FilterChip[];
	onReset?: () => void;
}) {
	return (
		<CrudTableFilters
			chips={chips.map((chip) => ({
				...chip,
				removeLabel: `Remover filtro: ${chip.label}`,
			}))}
			hasActiveFilters={chips.length > 0}
			onReset={onReset}
			resetLabel="Limpar filtros"
		>
			{children}
		</CrudTableFilters>
	);
}
export { FilterToolbar };
export type { FilterChip };
