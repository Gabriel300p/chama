import { Button } from "@chama/ui/primitives";
import { MagnifyingGlassIcon, TrayIcon } from "@phosphor-icons/react";
import { Styles } from "./styles";

function HistoryEmpty({
	hasContacts,
	clear,
}: {
	hasContacts: boolean;
	clear: () => void;
}) {
	const Icon = hasContacts ? MagnifyingGlassIcon : TrayIcon;
	return (
		<div className={Styles.empty}>
			<Icon size={32} aria-hidden="true" className="text-muted-foreground" />
			<h2 className={Styles.emptyTitle}>
				{hasContacts
					? "Nenhum contato corresponde aos filtros"
					: "Seu histórico começa no primeiro pedido"}
			</h2>
			<p className={Styles.emptyCopy}>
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
