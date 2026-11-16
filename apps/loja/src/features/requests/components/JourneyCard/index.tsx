import {
	ChatCircleDotsIcon,
	CheckIcon,
	PackageIcon,
	PaperPlaneTiltIcon,
	ShieldCheckIcon,
} from "@phosphor-icons/react";
import { JourneyStyles } from "./styles";

const JourneySteps = [
	{
		Icon: PaperPlaneTiltIcon,
		title: "Você chama",
		description: "Conta o que precisa e deixa seu contato.",
	},
	{
		Icon: ChatCircleDotsIcon,
		title: "O entregador recebe",
		description: "Um aviso com tudo para retornar.",
	},
	{
		Icon: CheckIcon,
		title: "A conversa se resolve",
		description: "O atendimento é confirmado por ele.",
	},
];
function JourneyCard() {
	return (
		<div data-testid="request-journey">
			<div className={JourneyStyles.visual} aria-hidden="true">
				<span className={JourneyStyles.parcel}>
					<PackageIcon size={36} weight="light" />
				</span>
				<span className={JourneyStyles.message}>
					<ChatCircleDotsIcon size={30} weight="light" />
				</span>
			</div>
			<h3 className={JourneyStyles.title}>A gente encurta essa conversa.</h3>
			<p className={JourneyStyles.intro}>
				Da sua loja ao entregador, sem expor o telefone pessoal dele.
			</p>
			<ol className={JourneyStyles.steps}>
				{JourneySteps.map(({ Icon, title, description }) => (
					<li className={JourneyStyles.step} key={title}>
						<span className={JourneyStyles.icon} aria-hidden="true">
							<Icon size={18} />
						</span>
						<div>
							<strong className={JourneyStyles.label}>{title}</strong>
							<p className={JourneyStyles.description}>{description}</p>
						</div>
					</li>
				))}
			</ol>
			<p className={JourneyStyles.footer}>
				<ShieldCheckIcon size={17} aria-hidden="true" />O contato certo, do
				jeito certo.
			</p>
		</div>
	);
}
export { JourneyCard };
