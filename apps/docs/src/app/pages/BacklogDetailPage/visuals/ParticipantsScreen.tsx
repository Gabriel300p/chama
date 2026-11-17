import {
	ArrowRightIcon,
	LinkIcon,
	UserCircleIcon,
} from "@phosphor-icons/react";
import { ScreenFrame } from "./ScreenFrame";

export function ParticipantsScreen() {
	return (
		<ScreenFrame
			title="Participantes e vínculos"
			subtitle="Exploração de uma gestão além dos exemplos fixos"
		>
			<div className="grid gap-6 md:grid-cols-2">
				<div className="rounded-2xl bg-card p-6">
					<p className="text-xs uppercase tracking-wider text-muted-foreground">
						Quem participa
					</p>
					{["Loja", "Entregador", "Operador"].map((role) => (
						<div
							key={role}
							className="mt-4 flex items-center gap-3 rounded-xl bg-secondary p-4"
						>
							<UserCircleIcon size={28} className="text-editorial" />
							<span className="text-sm font-medium">{role}</span>
							<span className="ml-auto text-xs text-muted-foreground">
								Cadastro
							</span>
						</div>
					))}
				</div>
				<div className="rounded-2xl bg-editorial-soft p-6">
					<LinkIcon size={34} className="text-editorial" />
					<p className="mt-5 font-display text-2xl">Um vínculo com contexto.</p>
					<div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl bg-card p-4 text-sm">
						<span>Loja</span>
						<ArrowRightIcon className="text-editorial" size={20} />
						<span>Entregador</span>
					</div>
					<p className="mt-5 text-sm leading-relaxed text-muted-foreground">
						Quem mantém os dados? Quem pode alterar uma associação? O que fica
						no histórico?
					</p>
				</div>
			</div>
		</ScreenFrame>
	);
}
