import { Button } from "@chama/ui/button";
import { Field } from "@chama/ui/field";
import { Input } from "@chama/ui/input";
import { useId, useState } from "react";
export function FieldDemo() {
	const id = useId();
	const [value, setValue] = useState("");
	const [checked, setChecked] = useState(false);
	const invalid = checked && !value.trim();
	return (
		<div className="docs-component-demo">
			<form
				noValidate
				onSubmit={(event) => {
					event.preventDefault();
					setChecked(true);
				}}
			>
				<Field
					id={id}
					label="Referência no Field"
					description="Rótulo, campo e ajuda relacionados."
					error={invalid ? "Informe uma referência neste exemplo." : undefined}
				>
					<Input
						id={id}
						value={value}
						onChange={(event) => {
							setValue(event.target.value);
							setChecked(false);
						}}
						aria-describedby={`${id}-help`}
						aria-invalid={invalid || undefined}
					/>
				</Field>
				<Button type="submit" variant="outline">
					Validar exemplo de Field
				</Button>
			</form>
			<output aria-live="polite">
				{checked && !invalid
					? "Referência de exemplo preenchida. Nenhum envio realizado."
					: "A composição controla a validação."}
			</output>
		</div>
	);
}
