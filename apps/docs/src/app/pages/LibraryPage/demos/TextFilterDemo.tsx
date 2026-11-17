import { TextFilter } from "@chama/ui/text-filter";
import { useState } from "react";

function TextFilterDemo() {
	const [value, setValue] = useState("");
	return (
		<div className="docs-component-demo">
			<TextFilter
				clearLabel="Limpar busca"
				aria-label="Buscar nos exemplos"
				value={value}
				onChange={setValue}
				placeholder="Digite uma referência"
			/>
			<output aria-live="polite">
				{value ? `Busca atual: ${value}` : "Nenhuma busca aplicada."}
			</output>
		</div>
	);
}
export { TextFilterDemo };
