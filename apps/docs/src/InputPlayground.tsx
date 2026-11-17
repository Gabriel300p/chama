import { Button } from "@chama/ui/button";
import { Input } from "@chama/ui/input";
import { useId, useRef, useState } from "react";

function InputPlayground() {
	const id = useId();
	const field = useRef<HTMLInputElement>(null);
	const [variant, setVariant] = useState<
		"default" | "form" | "search" | "login" | "filled"
	>("form");
	const [size, setSize] = useState<"sm" | "md" | "lg" | "login">("md");
	const [disabled, setDisabled] = useState(false);
	const [value, setValue] = useState("");
	const [submitted, setSubmitted] = useState(false);
	const invalid = submitted && !value.trim();
	return (
		<div className="docs-component-demo" data-testid="input-demo">
			<div className="docs-demo-controls">
				<div>
					<label htmlFor={`${id}-variant`}>Variante</label>
					<select
						id={`${id}-variant`}
						value={variant}
						onChange={(event) =>
							setVariant(event.target.value as typeof variant)
						}
					>
						{["default", "form", "search", "login", "filled"].map((item) => (
							<option key={item}>{item}</option>
						))}
					</select>
				</div>
				<div>
					<label htmlFor={`${id}-size`}>Tamanho</label>
					<select
						id={`${id}-size`}
						value={size}
						onChange={(event) => setSize(event.target.value as typeof size)}
					>
						{["sm", "md", "lg", "login"].map((item) => (
							<option key={item}>{item}</option>
						))}
					</select>
				</div>
				<label className="docs-check">
					<input
						type="checkbox"
						checked={disabled}
						onChange={(event) => setDisabled(event.target.checked)}
					/>
					Desabilitado
				</label>
			</div>
			<form
				noValidate
				onSubmit={(event) => {
					event.preventDefault();
					setSubmitted(true);
					if (!value.trim()) field.current?.focus();
				}}
			>
				<label htmlFor={id}>Referência de exemplo</label>
				<Input
					ref={field}
					id={id}
					value={value}
					onChange={(event) => {
						setValue(event.target.value);
						setSubmitted(false);
					}}
					variant={variant}
					size={size}
					disabled={disabled}
					aria-invalid={invalid || undefined}
					aria-describedby={`${id}-help`}
					placeholder="Ex.: 001"
				/>
				<p
					id={`${id}-help`}
					className={invalid ? "docs-demo-error" : undefined}
				>
					{invalid
						? "Informe uma referência para este exemplo."
						: "Exemplo de composição: o fluxo controla validação, rótulo e mensagem."}
				</p>
				<Button type="submit" variant="outline" disabled={disabled}>
					Conferir preenchimento
				</Button>
			</form>
		</div>
	);
}
export { InputPlayground };
