import { CheckIcon, HandshakeIcon } from "@phosphor-icons/react";
import { ScreenFrame } from "./ScreenFrame";

export function ConfirmationScreen() {
	return (
		<ScreenFrame
			title="A mesma conversa, duas perspectivas"
			subtitle="Confirmação da solicitação de contato"
		>
			<div className="grid gap-5 sm:grid-cols-2">
				{["Loja", "Entregador"].map((role) => (
					<div
						key={role}
						className="rounded-2xl bg-card p-6 text-center sm:p-8"
					>
						<p className="text-xs uppercase tracking-wider text-muted-foreground">
							{role}
						</p>
						<span className="mx-auto my-7 grid size-20 place-items-center rounded-full bg-success/10 text-success">
							<CheckIcon size={42} weight="bold" />
						</span>
						<p className="font-display text-2xl">Conversamos.</p>
						<p className="mt-3 text-sm text-muted-foreground">
							Esta parte reconhece que houve contato.
						</p>
					</div>
				))}
			</div>
			<div className="mt-6 flex items-center justify-center gap-3 rounded-2xl bg-secondary p-5">
				<HandshakeIcon className="shrink-0 text-success" size={26} />
				<p className="text-sm leading-relaxed">
					Confirmar a conversa atende à solicitação de contato. A solução da
					entrega continua sendo outro assunto.
				</p>
			</div>
		</ScreenFrame>
	);
}
