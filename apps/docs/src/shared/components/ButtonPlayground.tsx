import { Button } from "@chama/ui/button";
import { PaperPlaneTilt } from "@phosphor-icons/react";
import { useState } from "react";

const Variants = [
	"default",
	"destructive",
	"outline",
	"secondary",
	"ghost",
	"link",
	"simple",
] as const;
const Sizes = ["default", "sm", "md", "lg", "icon"] as const;
function ButtonPlayground() {
	const [variant, setVariant] = useState<(typeof Variants)[number]>("default");
	const [size, setSize] = useState<(typeof Sizes)[number]>("default");
	const [disabled, setDisabled] = useState(false);
	const [count, setCount] = useState(0);
	return (
		<div className="docs-playground">
			<div
				className={
					"docs-controls flex items-center flex-wrap gap-6 p-6 bg-(--secondary) [&_.docs-control]:grid [&_.docs-control]:gap-2 [&_.docs-control]:text-size-sm [&_.docs-checkbox]:flex [&_.docs-checkbox]:items-center [&_.docs-checkbox]:gap-2 [&_.docs-checkbox]:min-h-11 max-760:gap-4 max-760:p-4 max-760:[&_.docs-control]:flex-1 max-760:[&_.docs-control]:min-w-25 rounded-[10px]"
				}
			>
				<div className="docs-control">
					<label htmlFor="button-variant">Variante</label>
					<select
						className={
							'ui-select themed:bg-(--chama-ui-surface) themed:text-(--foreground) themed:border themed:border-solid themed:border-(--chama-ui-border-control) themed:rounded-lg themed:min-h-12 themed:focus:border-(--chama-ui-focus) themed:focus:outline-2 themed:focus:outline-solid themed:focus:outline-(--chama-ui-focus) themed:focus:outline-offset-3 themed:focus:shadow-none themed:[&[aria-invalid="true"]]:border-(--chama-ui-error)'
						}
						id="button-variant"
						value={variant}
						onChange={(event) => {
							const value = Variants.find(
								(item) => item === event.target.value,
							);
							if (value) setVariant(value);
						}}
					>
						{Variants.map((item) => (
							<option key={item}>{item}</option>
						))}
					</select>
				</div>
				<div className="docs-control">
					<label htmlFor="button-size">Tamanho</label>
					<select
						className={
							'ui-select themed:bg-(--chama-ui-surface) themed:text-(--foreground) themed:border themed:border-solid themed:border-(--chama-ui-border-control) themed:rounded-lg themed:min-h-12 themed:focus:border-(--chama-ui-focus) themed:focus:outline-2 themed:focus:outline-solid themed:focus:outline-(--chama-ui-focus) themed:focus:outline-offset-3 themed:focus:shadow-none themed:[&[aria-invalid="true"]]:border-(--chama-ui-error)'
						}
						id="button-size"
						value={size}
						onChange={(event) => {
							const value = Sizes.find((item) => item === event.target.value);
							if (value) setSize(value);
						}}
					>
						{Sizes.map((item) => (
							<option key={item}>{item}</option>
						))}
					</select>
				</div>
				<label
					className={
						"docs-checkbox [&_input]:w-5 [&_input]:h-5 [&_input]:accent-(--central-editorial)"
					}
				>
					<input
						type="checkbox"
						checked={disabled}
						onChange={(event) => setDisabled(event.target.checked)}
					/>
					Desabilitado
				</label>
			</div>
			<div
				className={
					"docs-demo min-h-40 bg-(--card) flex items-center justify-center p-8 border-solid border-(--border) border-0 rounded-[10px] py-9 px-7"
				}
				data-testid="button-demo"
			>
				<Button
					type="button"
					variant={variant}
					size={size}
					disabled={disabled}
					aria-label={
						size === "icon" ? "Pedir retorno — demonstração" : undefined
					}
					onClick={() => setCount((value) => value + 1)}
				>
					<PaperPlaneTilt aria-hidden="true" />
					{size !== "icon" && "Pedir retorno"}
				</Button>
			</div>
			<output className={"docs-demo-status block text-size-sm py-4 px-0"}>
				{count === 0
					? "Experimente o botão. Nenhuma solicitação será criada."
					: `Botão acionado ${count} vez(es). Demonstração local, sem envio.`}
			</output>
			<pre>
				<code>{`<Button variant="${variant}" size="${size}"${disabled ? " disabled" : ""}>${size === "icon" ? "…" : "Pedir retorno"}</Button>`}</code>
			</pre>
			{size === "icon" && (
				<p>
					Na versão apenas com ícone, forneça <code>aria-label</code>, como
					nesta demonstração.
				</p>
			)}
		</div>
	);
}
export { ButtonPlayground };
