import {
	IdentificationCardIcon,
	SlidersHorizontalIcon,
	StorefrontIcon,
	UserIcon,
} from "@phosphor-icons/react";
import { ScreenFrame } from "./ScreenFrame";

export function ProfileScreen() {
	return (
		<ScreenFrame
			title="Um lugar próprio para cada pessoa"
			subtitle="Exemplo de perfil · Entregador"
		>
			<div className="grid gap-6 md:grid-cols-3">
				<div className="rounded-2xl bg-secondary p-6">
					<span className="grid size-20 place-items-center rounded-full bg-editorial-soft font-display text-4xl">
						G
					</span>
					<p className="mt-5 font-display text-2xl">Gabriel</p>
					<p className="mt-1 text-sm text-muted-foreground">Entregador</p>
					<div className="mt-7 space-y-4 text-sm">
						<p className="flex items-center gap-3">
							<UserIcon size={19} /> Meu perfil
						</p>
						<p className="flex items-center gap-3 text-muted-foreground">
							<IdentificationCardIcon size={19} /> Informações
						</p>
						<p className="flex items-center gap-3 text-muted-foreground">
							<SlidersHorizontalIcon size={19} /> Preferências
						</p>
					</div>
				</div>
				<div className="space-y-5 md:col-span-2">
					<div className="rounded-2xl bg-card p-6">
						<p className="text-xs uppercase tracking-wider text-muted-foreground">
							Identidade
						</p>
						<p className="mt-4 text-sm text-muted-foreground">
							Nome de exibição
						</p>
						<p className="mt-1 font-medium">Gabriel</p>
						<p className="mt-5 text-sm text-muted-foreground">
							Papel no produto
						</p>
						<p className="mt-1 font-medium">Entregador</p>
					</div>
					<div className="rounded-2xl bg-card p-6">
						<p className="flex items-center gap-2 font-medium">
							<StorefrontIcon size={21} /> Contexto profissional
						</p>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
							As informações e permissões acompanham as tarefas de cada papel.
							Os campos finais ainda precisam ser definidos.
						</p>
					</div>
				</div>
			</div>
			<div className="mt-6 grid gap-3 sm:grid-cols-3">
				{[
					"Loja · solicitar e acompanhar",
					"Entregador · ler e retornar",
					"Admin · acompanhar a operação",
				].map((role) => (
					<p
						className="rounded-xl bg-secondary p-4 text-xs leading-relaxed"
						key={role}
					>
						{role}
					</p>
				))}
			</div>
		</ScreenFrame>
	);
}
