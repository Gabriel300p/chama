import {
	ArrowUpRightIcon,
	PhoneIcon,
	SparkleIcon,
} from "@phosphor-icons/react";
import { ScreenFrame } from "./ScreenFrame";

export function ChatScreen() {
	return (
		<ScreenFrame
			title="Conversa do contato"
			subtitle="Loja e Entregador · pedido 1234"
		>
			<div className="grid gap-6 md:grid-cols-3">
				<div className="space-y-5 rounded-2xl bg-card p-5 md:col-span-1">
					<p className="text-xs uppercase tracking-wider text-muted-foreground">
						Contexto à mão
					</p>
					<p className="font-display text-3xl">Pedido 1234</p>
					<div className="flex items-center gap-3">
						<span className="grid size-11 place-items-center rounded-xl bg-editorial-soft font-semibold">
							Z
						</span>
						<div>
							<p className="font-medium">Z Deli</p>
							<p className="text-xs text-muted-foreground">
								Solicitante do contato
							</p>
						</div>
					</div>
					<p className="text-sm leading-relaxed text-muted-foreground">
						Uma mensagem com o contexto que motivou o pedido de retorno.
					</p>
					<p className="flex items-center gap-2 text-xs text-muted-foreground">
						<PhoneIcon size={16} /> Retorno entre as pessoas
					</p>
				</div>
				<div className="flex flex-col gap-5 md:col-span-2">
					<div className="flex items-center justify-between">
						<p className="text-sm font-medium">Loja e Entregador</p>
						<span className="text-xs text-muted-foreground">
							Uma conversa, o mesmo contexto
						</span>
					</div>
					<div className="max-w-sm rounded-2xl rounded-tl-sm bg-secondary p-5">
						<p className="text-xs font-semibold text-muted-foreground">Loja</p>
						<p className="mt-2 text-sm leading-relaxed">
							Consegue me retornar sobre o pedido? Precisamos combinar um
							detalhe.
						</p>
					</div>
					<div className="ml-auto max-w-sm rounded-2xl rounded-tr-sm bg-success/10 p-5">
						<p className="text-xs font-semibold text-success">Entregador</p>
						<p className="mt-2 text-sm leading-relaxed">
							Já posso conversar. Me conta o que precisamos alinhar.
						</p>
					</div>
					<div className="mt-auto flex items-start gap-3 rounded-2xl bg-editorial-soft p-4 text-editorial">
						<SparkleIcon className="shrink-0" size={22} />
						<div>
							<p className="text-sm font-medium">Onde a IA pode ajudar?</p>
							<p className="mt-1 text-xs leading-relaxed">
								O papel da IA segue em exploração. Pessoas e contexto vêm
								primeiro.
							</p>
						</div>
						<ArrowUpRightIcon className="ml-auto shrink-0" size={17} />
					</div>
				</div>
			</div>
		</ScreenFrame>
	);
}
