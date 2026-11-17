export function Context() {
	return (
		<section
			className={
				"section wrap py-26.25 max-1050:py-18.75 max-650:py-15 w-[min(1280px,_calc(100%_-_112px))] mx-auto max-1050:w-[calc(100%_-_64px)] max-650:w-[calc(100%_-_40px)]"
			}
			id="projeto"
		>
			<div
				className={
					"section-head grid grid-cols-[1fr_1fr] gap-[10%] items-end mb-13 max-1050:gap-[7%] max-650:grid-cols-1 max-650:gap-6 max-650:mb-8"
				}
			>
				<div>
					<span
						className={
							"eyebrow text-size-2xs tracking-[0.12em] font-semibold block mb-6.25 text-(--muted) max-650:text-size-[9px] max-650:mb-5.25"
						}
					>
						01 — CONTEXTO
					</span>
					<h2 className="themed:font-brand-heading themed:font-display">
						Uma conversa
						<br />
						no meio do corre.
					</h2>
				</div>
				<div
					className={
						"copy max-w-117.5 text-size-sm leading-[1.8] text-(--muted) [&_p_+_p]:mt-3.75 max-650:text-size-label"
					}
				>
					<p>
						Tem uma loja precisando falar. Tem um entregador no caminho. A Chama
						organiza esse encontro: a loja solicita contato, o entregador
						entende o contexto e faz a ligação.
					</p>
					<p>
						Uma marca próxima para um produto que começa com gente conversando.
					</p>
					<span
						className={
							"project-note text-size-2xs block mt-6.75 text-(--muted) leading-[1.8]"
						}
					>
						Engenharia de produto · Gabriel Andrade
						<br />
						Chama / WeFind · projeto fictício de portfólio
					</span>
				</div>
			</div>
			<div
				className={
					"flow grid grid-cols-[1fr_50px_1fr_50px_1fr] gap-6.25 border-t [border-top-style:solid] border-t-(--line) pt-8.25 [&_>_div_>_span]:text-size-2xs [&_>_div_>_span]:text-(--orange) [&_>_div_>_span]:block [&_>_div_>_span]:mb-6.25 [&_strong]:block [&_strong]:font-[family-name:Bricolage,_sans-serif] [&_strong]:text-size-[25px] [&_strong]:font-medium [&_strong]:leading-[1.15] [&_strong]:tracking-tight [&_p]:text-size-caption [&_p]:text-(--muted) [&_p]:max-w-62.5 [&_p]:mt-3.5 max-1050:gap-3.75 max-1050:grid-cols-[1fr_30px_1fr_30px_1fr] max-1050:[&_strong]:text-size-[22px] max-650:grid-cols-1 max-650:gap-6.5 max-650:pt-6.5 max-650:[&_>_div]:grid max-650:[&_>_div]:grid-cols-[30px_1fr] max-650:[&_>_div]:gap-x-3.75 max-650:[&_>_div_>_span]:row-[1_/_3] max-650:[&_>_div_>_span]:mt-0.75 max-650:[&_>_div_>_span]:mx-0 max-650:[&_>_div_>_span]:mb-0 max-650:[&_strong]:text-size-2xl max-650:[&_p]:col-[2] max-650:[&_p]:mt-2 max-650:[&_p]:max-w-none max-650:[&_p]:text-size-caption"
				}
			>
				<div>
					<span>01</span>
					<strong>A loja chama.</strong>
					<p>O motivo acompanha o pedido de contato.</p>
				</div>
				<span
					className={
						"flow-arrow text-size-[26px] self-center text-(--muted) max-650:hidden"
					}
					aria-hidden="true"
				>
					→
				</span>
				<div>
					<span>02</span>
					<strong>A conversa acontece.</strong>
					<p>O entregador recebe o contexto e liga.</p>
				</div>
				<span
					className={
						"flow-arrow text-size-[26px] self-center text-(--muted) max-650:hidden"
					}
					aria-hidden="true"
				>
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
