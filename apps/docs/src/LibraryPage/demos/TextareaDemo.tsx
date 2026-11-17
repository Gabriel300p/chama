import { Textarea } from "@chama/ui/textarea";
import { useId, useState } from "react";
export function TextareaDemo() {
	const id = useId();
	const [value, setValue] = useState("");
	const [disabled, setDisabled] = useState(false);
	return (
		<div className="docs-component-demo">
			<label className="docs-check">
				<input
					type="checkbox"
					checked={disabled}
					onChange={(event) => setDisabled(event.target.checked)}
				/>
				Desabilitar mensagem
			</label>
			<label htmlFor={id}>Contexto de exemplo</label>
			<Textarea
				id={id}
				value={value}
				onChange={(event) => setValue(event.target.value)}
				disabled={disabled}
				rows={4}
				placeholder="Descreva o motivo do contato"
				aria-describedby={`${id}-help`}
			/>
			<p id={`${id}-help`}>Exemplo local. Nenhum dado é enviado.</p>
			<output aria-live="polite">
				{value.length} caracteres na demonstração.
			</output>
		</div>
	);
}
