import { cn } from "@chama/ui/cn";
import { useState } from "react";
import before from "../../../../../docs/evidence/entregador-evolution/images/02-clara.png";
import after from "../../../../../docs/evidence/entregador-evolution/images/27-recuperacao.png";

export function VersionComparison() {
	const [selected, setSelected] = useState("before");
	return (
		<div className="mt-10">
			<fieldset
				className="mb-5 flex gap-2 md:hidden"
				aria-label="Comparar versões do Entregador"
			>
				{[
					{ id: "before", label: "Primeiras explorações" },
					{ id: "after", label: "Versão integrada" },
				].map((item) => (
					<button
						key={item.id}
						type="button"
						aria-pressed={selected === item.id}
						onClick={() => setSelected(item.id)}
						className={cn(
							"min-h-11 rounded-lg border border-border px-4 py-2 text-sm transition-colors",
							selected === item.id
								? "bg-secondary text-foreground"
								: "text-muted-foreground hover:text-foreground",
						)}
					>
						{item.label}
					</button>
				))}
			</fieldset>
			<div className="grid gap-8 md:grid-cols-2">
				{[
					{
						id: "before",
						src: before,
						label: "Primeiras explorações",
						caption:
							"Uma composição clara, ainda explorando o lugar do contato e da fila.",
					},
					{
						id: "after",
						src: after,
						label: "Versão integrada",
						caption:
							"Contato em foco, fila, histórico e recuperação. Uma direção refinada por iteração.",
					},
				].map((item) => (
					<figure
						key={item.id}
						className={cn(
							"min-w-0 rounded-2xl bg-secondary p-6 md:block",
							selected !== item.id && "hidden",
						)}
					>
						<p className="mb-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
							{item.label}
						</p>
						<a
							href={item.src}
							target="_blank"
							rel="noreferrer"
							aria-label={`Ampliar captura: ${item.label} (nova aba)`}
							className="block"
						>
							<img
								src={item.src}
								alt={`Entregador Chama: ${item.label.toLowerCase()}`}
								loading="lazy"
								width="390"
								height="844"
								className="mx-auto h-100 w-auto max-w-full rounded-xl object-contain object-top"
							/>
						</a>
						<figcaption className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
							{item.caption}{" "}
							<span className="block mt-2 text-xs">
								Captura histórica · toque para ampliar.
							</span>
						</figcaption>
					</figure>
				))}
			</div>
		</div>
	);
}
