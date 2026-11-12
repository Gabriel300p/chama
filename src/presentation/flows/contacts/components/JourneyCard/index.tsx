import {
	ArrowDown,
	ArrowUpRight,
	Check,
	MessageCircle,
	PackageCheck,
	Send,
	ShieldCheck,
} from "lucide-react";

function JourneyCard() {
	return (
		<aside className="journey-card" aria-labelledby="journey-title">
			<div className="journey-visual" aria-hidden="true">
				<span className="orbit orbit-one" />
				<span className="orbit orbit-two" />
				<span className="orbit orbit-three" />
				<span className="visual-parcel">
					<PackageCheck size={37} strokeWidth={1.3} />
				</span>
				<span className="visual-message">
					<MessageCircle size={28} strokeWidth={1.6} />
					<span />
				</span>
				<span className="visual-check">
					<Check size={16} />
				</span>
				<span className="visual-spark">✳</span>
			</div>
			<p className="eyebrow">MENOS RUÍDO. MAIS CONEXÃO.</p>
			<h2 id="journey-title">
				A gente encurta
				<br />
				essa conversa.
			</h2>
			<p className="journey-intro">
				Da sua loja ao entregador,
				<br />
				sem expor o telefone pessoal dele.
			</p>
			<ol className="journey-steps">
				<li>
					<span>
						<Send size={16} />
					</span>
					<div>
						<strong>Você chama</strong>
						<p>Conta o que precisa e deixa seu contato.</p>
					</div>
				</li>
				<li className="journey-connector" aria-hidden="true">
					<ArrowDown size={12} />
				</li>
				<li>
					<span>
						<MessageCircle size={17} />
					</span>
					<div>
						<strong>O entregador recebe</strong>
						<p>Um aviso com tudo para retornar.</p>
					</div>
				</li>
				<li className="journey-connector" aria-hidden="true">
					<ArrowDown size={12} />
				</li>
				<li>
					<span>
						<PackageCheck size={17} />
					</span>
					<div>
						<strong>A conversa se resolve</strong>
						<p>O atendimento é confirmado por ele.</p>
					</div>
				</li>
			</ol>
			<div className="journey-footer">
				<ShieldCheck size={17} />
				<span>O contato certo, do jeito certo.</span>
				<ArrowUpRight size={15} />
			</div>
		</aside>
	);
}

export { JourneyCard };
