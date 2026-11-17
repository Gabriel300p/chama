import { Button } from "@chama/ui/primitives";
import { MagnifyingGlassIcon, TrayIcon } from "@phosphor-icons/react";

function HistoryEmpty({
	hasContacts,
	clear,
}: {
	hasContacts: boolean;
	clear: () => void;
}) {
	const Icon = hasContacts ? MagnifyingGlassIcon : TrayIcon;
	return (
		<div className="flex min-h-64 flex-col items-center justify-center gap-4 px-5 py-10 text-center">
			<Icon size={32} aria-hidden="true" className="text-muted-foreground" />
			<h2 className="themed:font-brand-heading themed:font-display font-display text-xl font-medium">
				{hasContacts
					? "Nenhum contato corresponde aos filtros"
					: "Seu histórico começa no primeiro pedido"}
			</h2>
			<p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
				{hasContacts
					? "Tente outro termo, mude o período ou limpe os filtros."
					: "Quando você pedir um retorno, poderá acompanhar a solicitação por aqui."}
			</p>
			{hasContacts && (
				<Button type="button" variant="secondary" onClick={clear}>
					Limpar filtros
				</Button>
			)}
		</div>
	);
}
export { HistoryEmpty };
