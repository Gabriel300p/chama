import { ArrowRightIcon, HeadsetIcon, MapPinIcon } from "@phosphor-icons/react";
import { ScreenFrame } from "./ScreenFrame";

export function SupportScreen() {
	return (
		<ScreenFrame
			title="Um caminho para pedir ajuda"
			subtitle="Entregador e Operação"
		>
			<div className="grid items-center gap-5 md:grid-cols-7">
				<div className="rounded-2xl bg-card p-6 md:col-span-3">
					<p className="text-xs uppercase tracking-wider text-muted-foreground">
						Pedido de apoio
					</p>
					<div className="mt-6 flex items-center gap-3">
						<span className="grid size-12 place-items-center rounded-full bg-editorial-soft font-display text-xl">
							G
						</span>
						<div>
							<p className="font-medium">Gabriel</p>
							<p className="text-xs text-muted-foreground">Entregador</p>
						</div>
					</div>
					<p className="mt-6 rounded-xl bg-secondary p-4 text-sm leading-relaxed">
						Preciso de ajuda para conduzir este contato.
					</p>
					<div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
						<MapPinIcon size={17} /> Contexto da solicitação disponível
					</div>
				</div>
				<ArrowRightIcon
					className="mx-auto rotate-90 text-editorial md:rotate-0"
					size={30}
				/>
				<div className="rounded-2xl bg-success/10 p-6 md:col-span-3">
					<HeadsetIcon className="text-success" size={40} weight="duotone" />
					<p className="mt-6 font-display text-2xl">Orientação humana.</p>
					<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
						A operação entende a dificuldade e ajuda o entregador a encontrar um
						encaminhamento.
					</p>
					<div className="mt-6 rounded-xl bg-card p-4">
						<p className="text-xs font-medium">
							Pedir ajuda não confirma a conversa.
						</p>
						<p className="mt-2 text-xs leading-relaxed text-muted-foreground">
							O canal e as regras desse atendimento ainda serão definidos.
						</p>
					</div>
				</div>
			</div>
		</ScreenFrame>
	);
}
