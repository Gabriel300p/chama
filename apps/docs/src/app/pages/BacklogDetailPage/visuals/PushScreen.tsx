import { Brand } from "@chama/ui/brand";
import { BellIcon, LockSimpleIcon } from "@phosphor-icons/react";
import { ScreenFrame } from "./ScreenFrame";

export function PushScreen() {
	return (
		<ScreenFrame
			title="E quando o app não está em primeiro plano?"
			subtitle="Notificação ilustrativa · prova de conceito separada"
		>
			<div className="grid items-center gap-8 md:grid-cols-2">
				<div className="mx-auto w-full max-w-xs rounded-3xl bg-secondary p-5">
					<LockSimpleIcon
						className="mx-auto mt-2 text-muted-foreground"
						size={22}
					/>
					<p className="mt-5 text-center font-display text-4xl">14:32</p>
					<div className="my-8 rounded-2xl bg-card p-5 shadow-sm">
						<div className="flex items-center gap-3">
							<Brand compact linked={false} variant="approved" />
							<p className="text-xs font-medium">Chama</p>
						</div>
						<p className="mt-4 text-sm font-medium">Uma loja pediu retorno.</p>
						<p className="mt-2 text-xs leading-relaxed text-muted-foreground">
							Abra o contexto para saber quem precisa conversar.
						</p>
					</div>
					<p className="pb-4 text-center text-xs text-muted-foreground">
						Representação de tela bloqueada
					</p>
				</div>
				<div>
					<BellIcon className="text-editorial" size={42} weight="duotone" />
					<p className="mt-5 font-display text-3xl">
						O aviso começa a conversa.
					</p>
					<p className="mt-4 text-sm leading-relaxed text-muted-foreground">
						Entregar um aviso, abrir o app e confirmar contato são
						acontecimentos diferentes.
					</p>
					<p className="mt-6 rounded-2xl bg-editorial-soft p-5 text-sm leading-relaxed">
						A entrega externa, a abertura do contato e o uso com a tela
						bloqueada ainda precisam de validação física.
					</p>
				</div>
			</div>
		</ScreenFrame>
	);
}
