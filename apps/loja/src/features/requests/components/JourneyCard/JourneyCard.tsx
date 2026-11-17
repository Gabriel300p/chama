import { ContactScene } from "./ContactScene";

const steps = [
	{
		number: "01",
		title: "Você pede",
		description: "Conta o que precisa e confere seu contato.",
	},
	{
		number: "02",
		title: "O entregador recebe",
		description: "Um aviso com sua mensagem e telefone.",
	},
	{
		number: "03",
		title: "O retorno acontece",
		description:
			"Ele confirma a conversa. Você finaliza ou reabre a solicitação.",
	},
];

function JourneyCard() {
	return (
		<div data-testid="request-journey" className="pb-2">
			<ContactScene />
			<h3 className="themed:font-brand-heading themed:font-display font-display text-2xl font-medium leading-tight tracking-tight">
				Nenhum retorno pendente.
			</h3>
			<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
				Precisa falar sobre uma entrega? Preencha o formulário. A gente encurta
				essa conversa.
			</p>
			<ol className="mt-7 grid gap-5">
				{steps.map(({ number, title, description }) => (
					<li key={number} className="flex items-start gap-4">
						<span
							aria-hidden="true"
							className="pt-0.5 font-display text-sm text-(--scene-foreground)"
						>
							{number}
						</span>
						<div>
							<p className="text-sm font-semibold">{title}</p>
							<p className="mt-1 text-xs leading-relaxed text-muted-foreground">
								{description}
							</p>
						</div>
					</li>
				))}
			</ol>
			<p className="mt-7 text-xs leading-relaxed text-muted-foreground">
				Quando você solicitar um retorno, poderá acompanhar tudo aqui.
			</p>
		</div>
	);
}

export { JourneyCard };
