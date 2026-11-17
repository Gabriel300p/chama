import { SparkleIcon } from "@phosphor-icons/react";

export function ChatConcept() {
	return (
		<div className="w-full max-w-xs space-y-3 rounded-2xl bg-secondary p-5 text-xs text-foreground shadow-sm">
			<div className="flex items-center gap-3">
				<span className="grid size-9 place-items-center rounded-xl bg-editorial-soft font-semibold">
					Z
				</span>
				<div>
					<p className="font-semibold">Z Deli</p>
					<p className="mt-0.5 text-muted-foreground">Conversa do contato</p>
				</div>
			</div>
			<p className="mr-5 rounded-xl bg-card p-3 leading-relaxed">
				Consegue me retornar sobre o pedido?
			</p>
			<p className="ml-5 rounded-xl bg-success/10 p-3 leading-relaxed">
				Já posso conversar com você.
			</p>
			<p className="flex items-center gap-2 pt-1 text-editorial">
				<SparkleIcon size={15} weight="fill" /> Auxílio de IA · em exploração
			</p>
		</div>
	);
}
