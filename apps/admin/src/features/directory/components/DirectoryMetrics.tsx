function DirectoryMetrics({
	count,
	kind,
	metrics,
}: {
	count: number;
	kind: "stores" | "couriers";
	metrics: {
		total: number;
		pending: number;
		attended: number;
		dismissed: number;
	};
}) {
	return (
		<section
			aria-label="Indicadores do cadastro"
			className="mb-6 grid grid-cols-2 gap-3 xl:grid-cols-4"
		>
			{[
				[
					kind === "stores" ? "Lojas" : "Entregadores",
					count,
					"Cadastros nesta consulta",
				],
				["Contatos", metrics.total, "Criados no período"],
				["Aguardando", metrics.pending, "Dos contatos do período"],
				["Retornos informados", metrics.attended, "Dos contatos do período"],
				["Dispensados", metrics.dismissed, "Separados das conversas"],
			].map(([label, value, note]) => (
				<div key={label} className="rounded-2xl bg-card p-5">
					<p className="text-sm text-muted-foreground">{label}</p>
					<p className="mt-3 font-display text-3xl font-semibold tabular-nums text-foreground">
						{value}
					</p>
					<p className="mt-2 text-xs text-muted-foreground">{note}</p>
				</div>
			))}
		</section>
	);
}
export { DirectoryMetrics };
