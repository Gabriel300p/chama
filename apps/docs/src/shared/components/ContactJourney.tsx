import {
	ChatCircleDotsIcon,
	CheckCircleIcon,
	MotorcycleIcon,
	StorefrontIcon,
} from "@phosphor-icons/react";

const Steps = [
	{
		title: "A Loja chama",
		text: "Referência, mensagem e telefone de retorno no mesmo pedido.",
		Icon: StorefrontIcon,
	},
	{
		title: "O Entregador retorna",
		text: "O contexto ajuda a entender quem espera e o que combinar.",
		Icon: MotorcycleIcon,
	},
	{
		title: "A conversa é confirmada",
		text: "O Entregador declara que falou com a Loja.",
		Icon: CheckCircleIcon,
	},
	{
		title: "A Operação acompanha",
		text: "O mesmo registro permite consultar pendências e acontecimentos.",
		Icon: ChatCircleDotsIcon,
	},
];
export function ContactJourney() {
	return (
		<ol
			aria-label="Como o contato acontece"
			className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-4"
		>
			{Steps.map(({ title, text, Icon }, index) => (
				<li key={title} className="rounded-xl bg-card p-5">
					<div className="mb-5 flex items-center justify-between text-editorial">
						<Icon size={26} aria-hidden="true" />
						<span className="text-xs">0{index + 1}</span>
					</div>
					<h3 className="themed:font-brand-heading themed:font-display font-display text-lg font-medium">
						{title}
					</h3>
					<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
						{text}
					</p>
				</li>
			))}
		</ol>
	);
}
