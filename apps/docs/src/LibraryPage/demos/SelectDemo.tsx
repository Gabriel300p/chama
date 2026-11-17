import { Select } from "@chama/ui/select";
import { useId, useState } from "react";
export function SelectDemo() {
	const id = useId();
	const [value, setValue] = useState("pending");
	const [disabled, setDisabled] = useState(false);
	return (
		<div className="docs-component-demo">
			<label className="docs-check">
				<input
					type="checkbox"
					checked={disabled}
					onChange={(event) => setDisabled(event.target.checked)}
				/>
				Desabilitar seleção
			</label>
			<label htmlFor={id}>Situação de exemplo</label>
			<Select
				id={id}
				value={value}
				onChange={(event) => setValue(event.target.value)}
				disabled={disabled}
			>
				<option value="pending">Aguardando retorno</option>
				<option value="attended">Conversa confirmada</option>
			</Select>
			<output aria-live="polite">
				Seleção demonstrada:{" "}
				{value === "pending" ? "aguardando retorno" : "conversa confirmada"}.
			</output>
		</div>
	);
}
