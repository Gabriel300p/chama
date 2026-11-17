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
			<div className="docs-controls">
				<div className="docs-control">
					<label htmlFor="button-variant">Variante</label>
					<select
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
				<label className="docs-checkbox">
					<input
						type="checkbox"
						checked={disabled}
						onChange={(event) => setDisabled(event.target.checked)}
					/>
					Desabilitado
				</label>
			</div>
			<div className="docs-demo" data-testid="button-demo">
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
			<output className="docs-demo-status">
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
