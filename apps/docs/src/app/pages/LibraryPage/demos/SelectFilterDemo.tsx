import { SelectFilter } from "@chama/ui/select-filter";
import { useState } from "react";

function SelectFilterDemo() {
	const [value, setValue] = useState("all");
	return (
		<div className="docs-component-demo">
			<SelectFilter
				label="Situação dos exemplos"
				value={value}
				onChange={setValue}
				options={[
					{ value: "all", label: "Todas" },
					{ value: "pending", label: "Aguardando retorno" },
					{ value: "attended", label: "Conversa confirmada" },
				]}
			/>
			<output aria-live="polite">
				{value === "all"
					? "Todas as situações."
					: value === "pending"
						? "Aguardando retorno."
						: "Conversa confirmada."}
			</output>
		</div>
	);
}
export { SelectFilterDemo };
