import { cn } from "@chama/ui/utils";
import { BrandPalette } from "./content";

export function PaletteBoard() {
	return (
		<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
			{BrandPalette.map((color) => (
				<div
					key={color.id}
					className="overflow-hidden rounded-xl border border-border bg-card"
				>
					<div
						className={cn(
							"flex min-h-32 items-center justify-between px-5 sm:min-h-40 sm:px-6",
							color.id === "laranja" && "bg-identity-orange text-identity-navy",
							color.id === "teal" && "bg-identity-teal text-identity-cream",
							color.id === "salvia" && "bg-identity-sage text-identity-navy",
							color.id === "creme" && "bg-identity-cream text-identity-navy",
							color.id === "slate" && "bg-identity-slate text-identity-cream",
							color.id === "navy" && "bg-identity-navy text-identity-cream",
						)}
						aria-hidden="true"
					>
						<span className="font-display text-5xl">Aa</span>
						<span className="h-8 w-8 rounded-full border border-current" />
					</div>
					<dl className="flex flex-wrap items-center justify-between gap-2 p-4">
						<dt className="text-sm font-semibold">{color.name}</dt>
						<dd className="font-mono text-xs text-muted-foreground">
							{color.hex}
						</dd>
					</dl>
				</div>
			))}
		</div>
	);
}
