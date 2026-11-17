import {
	HeadsetIcon,
	MotorcycleIcon,
	StorefrontIcon,
} from "@phosphor-icons/react";
import { ScreenFrame } from "./ScreenFrame";

const Tasks = [
	{
		role: "Loja",
		icon: StorefrontIcon,
		task: "Pedir retorno",
		question: "Encontra o que precisa informar?",
	},
	{
		role: "Entregador",
		icon: MotorcycleIcon,
		task: "Retornar e confirmar",
		question: "Distingue ligação, conversa e confirmação?",
	},
	{
		role: "Operação",
		icon: HeadsetIcon,
		task: "Acompanhar",
		question: "Entende o que ainda está pendente?",
	},
];
export function ResearchScreen() {
	return (
		<ScreenFrame
			title="Observar antes de concluir"
			subtitle="Três públicos · tarefas para uma pesquisa futura"
		>
			<div className="grid gap-4 md:grid-cols-3">
				{Tasks.map(({ role, icon: Icon, task, question }) => (
					<div className="rounded-2xl bg-card p-6" key={role}>
						<Icon size={40} weight="duotone" className="text-editorial" />
						<p className="mt-6 text-xs uppercase tracking-wider text-muted-foreground">
							{role}
						</p>
						<p className="mt-3 font-display text-2xl">{task}</p>
						<p className="mt-6 rounded-xl bg-secondary p-4 text-sm leading-relaxed">
							{question}
						</p>
						<p className="mt-5 text-xs text-muted-foreground">O que observar</p>
					</div>
				))}
			</div>
			<p className="mt-6 rounded-2xl bg-editorial-soft p-5 text-sm leading-relaxed">
				São perguntas de pesquisa. Ainda não representam resultados obtidos com
				usuários.
			</p>
		</ScreenFrame>
	);
}
