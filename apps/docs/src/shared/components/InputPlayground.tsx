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
		<div
			className={
				'docs-component-demo border border-solid border-(--border) bg-(--card) p-6 my-5 mx-0 [&_label]:block [&_label]:text-size-sm [&_label]:font-semibold [&_select]:block [&_select]:bg-(--card) [&_select]:text-(--foreground) [&_select]:border [&_select]:border-solid [&_select]:border-(--border) [&_select]:py-2.5 [&_select]:px-3 [&_select]:rounded-md [&_select]:my-2 [&_select]:mx-0 [&_select]:min-h-11 [&_select]:max-w-full [&_.ui-input]:bg-(--card) [&_.ui-input]:text-(--foreground) [&_.ui-input]:border-(--chama-ui-border-control) [&_.ui-input[aria-invalid="true"]]:border-(--chama-ui-error) [&_input::placeholder]:text-(--muted-foreground) [&_.ui-input:focus]:border-(--docs-focus) [&_.ui-input:focus]:outline-2 [&_.ui-input:focus]:outline-solid [&_.ui-input:focus]:outline-(--docs-focus) [&_.ui-input:focus]:outline-offset-3 [&_.ui-input:focus]:shadow-none [&_:is(.feedback_p,_.loading-state,_.input-trailing)]:text-(--muted-foreground) [&_.feedback_>_svg]:text-(--central-editorial) [&_.docs-check]:flex [&_.docs-check]:items-center [&_.docs-check]:gap-2 [&_form_label]:mb-2.5 [&_form_p]:text-size-label [&_form_p]:text-(--muted-foreground) [&_form_p]:my-3 [&_form_p]:mx-0 max-600:p-4'
			}
			data-testid="input-demo"
		>
			<div className={"docs-demo-controls flex flex-wrap gap-5 mb-6"}>
				<div>
					<label htmlFor={`${id}-variant`}>Variante</label>
					<select
						className={
							'ui-select themed:bg-(--chama-ui-surface) themed:text-(--foreground) themed:border themed:border-solid themed:border-(--chama-ui-border-control) themed:rounded-lg themed:min-h-12 themed:focus:border-(--chama-ui-focus) themed:focus:outline-2 themed:focus:outline-solid themed:focus:outline-(--chama-ui-focus) themed:focus:outline-offset-3 themed:focus:shadow-none themed:[&[aria-invalid="true"]]:border-(--chama-ui-error)'
						}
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
						className={
							'ui-select themed:bg-(--chama-ui-surface) themed:text-(--foreground) themed:border themed:border-solid themed:border-(--chama-ui-border-control) themed:rounded-lg themed:min-h-12 themed:focus:border-(--chama-ui-focus) themed:focus:outline-2 themed:focus:outline-solid themed:focus:outline-(--chama-ui-focus) themed:focus:outline-offset-3 themed:focus:shadow-none themed:[&[aria-invalid="true"]]:border-(--chama-ui-error)'
						}
						id={`${id}-size`}
						value={size}
						onChange={(event) => setSize(event.target.value as typeof size)}
					>
						{["sm", "md", "lg", "login"].map((item) => (
							<option key={item}>{item}</option>
						))}
					</select>
				</div>
				<label className={"docs-check [&_input]:w-4.5 [&_input]:h-4.5"}>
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
