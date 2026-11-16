import { DatabaseIcon, KeyIcon, LifebuoyIcon } from "@phosphor-icons/react";
import { ScreenFrame } from "./ScreenFrame";

const Needs = [
	{
		icon: KeyIcon,
		label: "Quem acessa",
		title: "Identidade e permissões",
		body: "Definir quem vê, cria e altera cada informação.",
	},
	{
		icon: DatabaseIcon,
		label: "O que fica",
		title: "Dados duráveis",
		body: "Decidir o que preservar e como recuperar o histórico.",
	},
	{
		icon: LifebuoyIcon,
		label: "Quem cuida",
		title: "Continuidade",
		body: "Estabelecer responsáveis e condições de operação.",
	},
];
export function OperationScreen() {
	return (
		<ScreenFrame
			title="Além da demonstração"
			subtitle="Condições a definir antes de usar dados reais"
		>
			<div className="mb-6 flex flex-wrap justify-center gap-3">
				{["Loja", "Entregador", "Operação"].map((role) => (
					<span
						key={role}
						className="rounded-full bg-secondary px-5 py-3 text-sm"
					>
						{role}
					</span>
				))}
			</div>
			<div className="grid gap-4 md:grid-cols-3">
				{Needs.map(({ icon: Icon, label, title, body }) => (
					<div key={label} className="rounded-2xl bg-card p-6">
						<Icon size={35} className="text-brand-link" />
						<p className="mt-6 text-xs uppercase tracking-wider text-muted-foreground">
							{label}
						</p>
						<p className="mt-3 font-display text-2xl">{title}</p>
						<p className="mt-4 text-sm leading-relaxed text-muted-foreground">
							{body}
						</p>
					</div>
				))}
			</div>
			<p className="mt-6 text-center text-xs text-muted-foreground">
				Uma decisão futura de produto e operação, sem escolha de provedor nesta
				etapa.
			</p>
		</ScreenFrame>
	);
}
