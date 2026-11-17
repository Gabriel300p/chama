import { cn } from "@chama/ui/utils";
import { BrandPalette } from "./content";

export function PaletteBoard() {
	return (
		<div className="overflow-hidden rounded-2xl sm:rounded-3xl">
			<div className="grid sm:grid-cols-3">
				<div className="flex min-h-80 flex-col justify-between bg-identity-orange p-6 text-identity-navy sm:col-span-2 sm:min-h-96 sm:p-10">
					<span className="text-xs font-semibold uppercase tracking-widest">
						01 · Laranja / Presença
					</span>
					<p className="my-10 max-w-lg font-display text-6xl leading-none tracking-tight sm:text-8xl">
						Pode
						<br />
						chamar.
					</p>
					<p className="max-w-sm text-sm leading-relaxed">
						O ponto de energia da marca. Uma presença que aproxima e chama para
						a conversa.
					</p>
				</div>
				<div className="flex min-h-64 flex-col justify-between bg-identity-teal p-6 text-identity-cream sm:p-8">
					<span className="text-xs font-semibold uppercase tracking-widest">
						02 · Teal / Apoio
					</span>
					<p className="my-8 font-display text-4xl leading-tight">
						Uma pausa.
						<br />
						Um respiro.
					</p>
					<p className="text-sm leading-relaxed">
						Profundidade para compor, sem disputar a atenção principal.
					</p>
				</div>
			</div>
			<div className="grid grid-cols-2 sm:grid-cols-4">
				{BrandPalette.filter(
					(color) => !["laranja", "teal"].includes(color.id),
				).map((color) => (
					<div
						key={color.id}
						className={cn(
							"flex min-h-36 flex-col justify-between p-5 sm:min-h-44 sm:p-6",
							color.id === "salvia" && "bg-identity-sage text-identity-navy",
							color.id === "creme" && "bg-identity-cream text-identity-navy",
							color.id === "slate" && "bg-identity-slate text-identity-cream",
							color.id === "navy" && "bg-identity-navy text-identity-cream",
						)}
					>
						<span className="text-sm font-semibold">{color.name}</span>
						<span className="font-mono text-xs">{color.hex}</span>
					</div>
				))}
			</div>
		</div>
	);
}
