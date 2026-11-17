import {
	ArrowCounterClockwiseIcon,
	ClockCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { ScreenFrame } from "./ScreenFrame";

export function CorrectionScreen() {
	return (
		<ScreenFrame
			title="Corrigir sem apagar o que aconteceu"
			subtitle="Ilustração da correção publicada em B11"
		>
			<div className="grid gap-6 md:grid-cols-2">
				<div className="rounded-2xl bg-card p-6">
					<p className="text-xs uppercase tracking-wider text-muted-foreground">
						Registro do contato
					</p>
					<p className="mt-5 font-display text-3xl">Pedido 1234</p>
					<p className="mt-3 text-sm text-muted-foreground">
						Uma conversa foi confirmada.
					</p>
					<div className="mt-8 flex items-start gap-4 rounded-xl bg-secondary p-5">
						<ArrowCounterClockwiseIcon
							className="shrink-0 text-editorial"
							size={28}
						/>
						<div>
							<p className="font-medium">E se houve um engano?</p>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
								B11 revisado permite reabrir pela Loja, com descrição
								obrigatória e histórico preservado. Encerramentos têm janela de
								24 horas inclusivas.
							</p>
						</div>
					</div>
				</div>
				<div className="rounded-2xl bg-secondary p-6">
					<ClockCounterClockwiseIcon size={32} className="text-editorial" />
					<p className="mt-5 font-display text-2xl">O histórico continua.</p>
					<div className="mt-6 space-y-4">
						{[
							"Contato solicitado",
							"Conversa confirmada",
							"Reabertura pela Loja · integrada a B11",
						].map((event, index) => (
							<div key={event} className="flex items-center gap-3">
								<span className="grid size-8 place-items-center rounded-full bg-card text-xs text-muted-foreground">
									{index + 1}
								</span>
								<span className="text-sm">{event}</span>
							</div>
						))}
					</div>
					<p className="mt-6 text-xs leading-relaxed text-muted-foreground">
						Somente a Loja pode reabrir o contato. O registro volta às
						pendências do entregador, com justificativa visível.
					</p>
				</div>
			</div>
		</ScreenFrame>
	);
}
