import { FilterToolbar } from "@chama/ui/filter-toolbar";
import { SelectFilter } from "@chama/ui/select-filter";
import { TextFilter } from "@chama/ui/text-filter";
import { useState } from "react";

function FilterToolbarDemo() {
	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("all");
	const chips = [
		...(search
			? [
					{
						id: "search",
						label: `Busca: ${search}`,
						onRemove: () => setSearch(""),
					},
				]
			: []),
		...(status !== "all"
			? [
					{
						id: "status",
						label: "Aguardando retorno",
						onRemove: () => setStatus("all"),
					},
				]
			: []),
	];
	return (
		<div className="docs-component-demo">
			<FilterToolbar
				chips={chips}
				onReset={() => {
					setSearch("");
					setStatus("all");
				}}
			>
				<TextFilter
					clearLabel="Limpar busca"
					aria-label="Buscar na barra de exemplo"
					value={search}
					onChange={setSearch}
				/>
				<SelectFilter
					label="Filtrar situação na barra"
					value={status}
					onChange={setStatus}
					options={[
						{ value: "all", label: "Todas" },
						{ value: "pending", label: "Aguardando retorno" },
					]}
				/>
			</FilterToolbar>
			<output aria-live="polite">{chips.length} filtros ativos.</output>
		</div>
	);
}
export { FilterToolbarDemo };
