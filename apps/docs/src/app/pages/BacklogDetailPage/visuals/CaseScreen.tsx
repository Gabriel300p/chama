import {
	ArrowUpRightIcon,
	CheckCircleIcon,
	CompassIcon,
	LightbulbIcon,
	StackIcon,
} from "@phosphor-icons/react";
import { ScreenFrame } from "./ScreenFrame";

const Chapters = [
	{ icon: CompassIcon, title: "Problema", text: "Por que pedir retorno?" },
	{ icon: LightbulbIcon, title: "Decisões", text: "O motivo das escolhas." },
	{
		icon: StackIcon,
		title: "Experiência",
		text: "Três perspectivas conectadas.",
	},
	{ icon: CheckCircleIcon, title: "Evidências", text: "O que foi verificado." },
];
export function CaseScreen() {
	return (
		<ScreenFrame
			title="Dar contexto ao que foi construído"
			subtitle="Central do Produto · materiais existentes e aprendizados futuros"
		>
			<div className="rounded-2xl bg-editorial-soft p-6 sm:p-8">
				<p className="text-xs uppercase tracking-wider text-editorial">
					Produto, design e construção
				</p>
				<p className="mt-4 max-w-lg font-display text-3xl leading-tight sm:text-4xl">
					Uma conversa com contexto também merece uma história.
				</p>
			</div>
			<div className="mt-5 grid gap-4 sm:grid-cols-2">
				{Chapters.map(({ icon: Icon, title, text }) => (
					<div
						className="flex items-start gap-4 rounded-2xl bg-card p-5"
						key={title}
					>
						<Icon className="shrink-0 text-editorial" size={28} />
						<div>
							<p className="font-medium">{title}</p>
							<p className="mt-2 text-sm text-muted-foreground">{text}</p>
						</div>
						<ArrowUpRightIcon
							className="ml-auto shrink-0 text-muted-foreground"
							size={17}
						/>
					</div>
				))}
			</div>
		</ScreenFrame>
	);
}
