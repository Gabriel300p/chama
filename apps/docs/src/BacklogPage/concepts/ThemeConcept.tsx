export function ThemeConcept() {
	return (
		<div className="grid w-full max-w-xs grid-cols-2 gap-3 text-xs">
			{/* Fixed opposite surfaces illustrate both future themes together, independent of the Central theme. */}
			<div className="space-y-4 rounded-2xl bg-identity-cream p-4 text-identity-teal shadow-sm">
				<p className="font-medium">Claro</p>
				<div className="space-y-2">
					<span className="block h-2 rounded-full bg-identity-teal/20" />
					<span className="block h-2 w-3/4 rounded-full bg-identity-teal/20" />
				</div>
				<span className="block h-6 w-14 rounded-lg bg-identity-teal" />
			</div>
			<div className="space-y-4 rounded-2xl bg-identity-teal p-4 text-identity-cream shadow-sm">
				<p className="font-medium">Escuro</p>
				<div className="space-y-2">
					<span className="block h-2 rounded-full bg-identity-cream/20" />
					<span className="block h-2 w-3/4 rounded-full bg-identity-cream/20" />
				</div>
				<span className="block h-6 w-14 rounded-lg bg-identity-sage" />
			</div>
		</div>
	);
}
