import { cn } from "../cn";
import { FunnelFilter as Funnel } from "./Crud/funnel-filter";

function TableSortControls<T extends string>({
	sort,
	direction,
	options,
	className,
	onChange,
}: {
	className?: string;
	sort: T;
	direction: "asc" | "desc";
	options: { value: T; label: string }[];
	onChange: (value: { sort?: T; direction?: "asc" | "desc" }) => void;
}) {
	return (
		<div className={cn("mb-3 flex flex-wrap gap-2 md:hidden", className)}>
			<Funnel
				title="Ordenar por"
				selectedCountLabel={() =>
					options.find((option) => option.value === sort)?.label ?? sort
				}
				value={[sort]}
				selectionMode="single"
				options={options}
				placeholder="Buscar ordenação…"
				emptyLabel="Nenhuma opção encontrada"
				clearLabel="Restaurar ordenação"
				onChange={(values) =>
					onChange({
						sort:
							options.find((option) => option.value === values[0])?.value ??
							options[0].value,
					})
				}
			/>
			<Funnel
				title="Direção"
				selectedCountLabel={() => (direction === "asc" ? "ASC" : "DESC")}
				value={[direction]}
				selectionMode="single"
				options={[
					{ value: "desc", label: "Decrescente" },
					{ value: "asc", label: "Crescente" },
				]}
				placeholder="Buscar direção…"
				emptyLabel="Nenhuma opção encontrada"
				clearLabel="Restaurar direção"
				onChange={(values) =>
					onChange({ direction: values[0] === "asc" ? "asc" : "desc" })
				}
			/>
		</div>
	);
}
export { TableSortControls };
