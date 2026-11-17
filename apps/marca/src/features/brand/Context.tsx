export function Context() {
	return (
		<section className="section wrap" id="projeto">
			<div className="section-head">
				<div>
					<span className="eyebrow">01 — CONTEXTO</span>
					<h2>
						Uma conversa
						<br />
						no meio do corre.
					</h2>
				</div>
				<div className="copy">
					<p>
						Tem uma loja precisando falar. Tem um entregador no caminho. A Chama
						organiza esse encontro: a loja solicita contato, o entregador
						entende o contexto e faz a ligação.
					</p>
					<p>
						Uma marca próxima para um produto que começa com gente conversando.
					</p>
					<span className="project-note">
						Engenharia de produto · Gabriel Andrade
						<br />
						Chama / WeFind · projeto fictício de portfólio
					</span>
				</div>
			</div>
			<div className="flow">
				<div>
					<span>01</span>
					<strong>A loja chama.</strong>
					<p>O motivo acompanha o pedido de contato.</p>
				</div>
				<span className="flow-arrow" aria-hidden="true">
					→
				</span>
				<div>
					<span>02</span>
					<strong>A conversa acontece.</strong>
					<p>O entregador recebe o contexto e liga.</p>
				</div>
				<span className="flow-arrow" aria-hidden="true">
					→
				</span>
				<div>
					<span>03</span>
					<strong>O retorno fica claro.</strong>
					<p>A confirmação fecha o ciclo.</p>
				</div>
			</div>
		</section>
	);
}
