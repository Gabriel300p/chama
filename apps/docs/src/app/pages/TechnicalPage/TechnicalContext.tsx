import Sources from "../../../../../../docs/engineering/sources.json";

function TechnicalContext() {
	return (
		<div className="grid gap-5 rounded-lg bg-card p-5 sm:grid-cols-3">
			<div>
				<p className="text-xs text-muted-foreground">Referência</p>
				<p className="mt-1 text-sm font-semibold">
					Fonte consolidada da entrega
				</p>
			</div>
			<div>
				<p className="text-xs text-muted-foreground">Conferência documental</p>
				<p className="mt-1 text-sm font-semibold">
					{new Date(Sources.checkedAt).toLocaleDateString("pt-BR", {
						timeZone: "UTC",
					})}{" "}
					· ficha consolidada
				</p>
			</div>
			<div>
				<p className="text-xs text-muted-foreground">
					Responsável pelo produto
				</p>
				<p className="mt-1 text-sm font-semibold">{Sources.owner}</p>
			</div>
			<p className="text-sm text-muted-foreground sm:col-span-3">
				Leitura do estado implementado e das evidências disponíveis. Revisões
				por componente e limites da verificação aparecem nas fontes; esta ficha
				não é uma certificação de produção.
			</p>
		</div>
	);
}
export { TechnicalContext };
