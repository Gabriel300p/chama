export function ThemeConcept() {
	return (
		<div className="grid w-full max-w-xs grid-cols-2 gap-3 text-xs">
			{/* Fixed opposite surfaces illustrate both future themes together, independent of the Central theme. */}
			<div className="space-y-4 rounded-2xl bg-stone-100 p-4 text-stone-900 shadow-sm">
				<p className="font-medium">Claro</p>
				<div className="space-y-2">
					<span className="block h-2 rounded-full bg-stone-300" />
					<span className="block h-2 w-3/4 rounded-full bg-stone-300" />
				</div>
				<span className="block h-6 w-14 rounded-lg bg-primary" />
			</div>
			<div className="space-y-4 rounded-2xl bg-stone-800 p-4 text-stone-100 shadow-sm">
				<p className="font-medium">Escuro</p>
				<div className="space-y-2">
					<span className="block h-2 rounded-full bg-stone-600" />
					<span className="block h-2 w-3/4 rounded-full bg-stone-600" />
				</div>
				<span className="block h-6 w-14 rounded-lg bg-primary" />
			</div>
		</div>
	);
}
