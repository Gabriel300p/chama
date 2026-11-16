import {
	ChatCircleDotsIcon,
	CheckIcon,
	PackageIcon,
	PaperPlaneTiltIcon,
	ShieldCheckIcon,
} from "@phosphor-icons/react";

function JourneyCard() {
	return (
		<div className="journey-card">
			<div className="journey-visual" aria-hidden="true">
				<span className="journey-orbit" />
				<span className="journey-parcel">
					<PackageIcon size={36} weight="light" />
				</span>
				<span className="journey-message">
					<ChatCircleDotsIcon size={30} weight="light" />
				</span>
				<span className="journey-check">
					<CheckIcon size={14} weight="bold" />
				</span>
			</div>
			<h3>A gente encurta essa conversa.</h3>
			<p className="journey-intro">
				Da sua loja ao entregador, sem expor o telefone pessoal dele.
			</p>
			<ol className="journey-steps">
				<li>
					<span className="journey-step-icon" aria-hidden="true">
						<PaperPlaneTiltIcon size={18} />
					</span>
					<div>
						<strong>Você chama</strong>
						<p>Conta o que precisa e deixa seu contato.</p>
					</div>
				</li>
				<li>
					<span className="journey-step-icon" aria-hidden="true">
						<ChatCircleDotsIcon size={18} />
					</span>
					<div>
						<strong>O entregador recebe</strong>
						<p>Um aviso com tudo para retornar.</p>
					</div>
				</li>
				<li>
					<span className="journey-step-icon" aria-hidden="true">
						<CheckIcon size={18} />
					</span>
					<div>
						<strong>A conversa se resolve</strong>
						<p>O atendimento é confirmado por ele.</p>
					</div>
				</li>
			</ol>
			<p className="journey-footer">
				<ShieldCheckIcon size={17} aria-hidden="true" />O contato certo, do
				jeito certo.
			</p>
		</div>
	);
}

export { JourneyCard };
