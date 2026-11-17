import { useId, useState } from "react";
import { brandAsset } from "../../assets";

export function StyleGuide() {
	const [activated, setActivated] = useState(false);
	const [expanded, setExpanded] = useState(false);
	const contextId = useId();

	return (
		<section className="section wrap dark-guide" id="guia-escuro">
			<div className="section-head">
				<div>
					<span className="eyebrow">08 — STYLE GUIDE / ESCURO</span>
					<h2>
						A cor aparece.
						<br />A informação fica.
					</h2>
				</div>
				<p className="copy">
					Grafite na base. Laranja nas ações que importam. Teal como apoio. Uma
					referência visual para aproximar marca e interface, antes de levar as
					regras aos apps.
				</p>
			</div>
			<div className="ui-role-strip chama-ui-dark">
				<div>
					<i style={{ background: "#121212" }}></i>
					<strong>Fundo</strong>
					<code>#121212</code>
				</div>
				<div>
					<i style={{ background: "#1C1C1C" }}></i>
					<strong>Superfície</strong>
					<code>#1C1C1C</code>
				</div>
				<div>
					<i style={{ background: "#242424" }}></i>
					<strong>Elevação</strong>
					<code>#242424</code>
				</div>
				<div>
					<i style={{ background: "#F5F5F5" }}></i>
					<strong>Texto</strong>
					<code>#F5F5F5</code>
				</div>
				<div>
					<i style={{ background: "#EA580C" }}></i>
					<strong>Ação</strong>
					<code>#EA580C</code>
				</div>
				<div>
					<i style={{ background: "#134E4A" }}></i>
					<strong>Apoio</strong>
					<code>#134E4A</code>
				</div>
			</div>
			<div className="ui-grid chama-ui-dark" data-ui-demo>
				<article className="ui-specimen ui-actions">
					<span className="ui-kicker">01 / AÇÕES</span>
					<h3>Uma ação em destaque.</h3>
					<p className="ui-description">
						Texto escuro no laranja. As ações secundárias ficam neutras.
					</p>
					<div className="ui-button-row">
						<button
							className="ui-button"
							type="button"
							onClick={() => setActivated(true)}
							data-demo-primary
						>
							Experimentar ação <span aria-hidden="true">↗</span>
						</button>
						<button
							className="ui-button ui-secondary"
							type="button"
							data-demo-secondary
							onClick={() => setExpanded((current) => !current)}
							aria-expanded={expanded}
							aria-controls={contextId}
						>
							Ver contexto
						</button>
					</div>
					<output className="ui-feedback" data-demo-feedback>
						{activated
							? "Exemplo acionado. Esta é uma demonstração visual."
							: "Exemplo ilustrativo. Nenhuma ligação é realizada."}
					</output>
					<div
						id={contextId}
						className="ui-context"
						data-demo-details
						hidden={!expanded}
					>
						O teal pode acolher contexto e informação de apoio. Ele não
						substitui automaticamente a cor de sucesso.
					</div>
				</article>
				<article className="ui-specimen">
					<span className="ui-kicker">02 / ENTRADA</span>
					<label className="ui-label" htmlFor="guide-phone">
						Telefone com DDD
					</label>
					<input
						className="ui-input"
						id="guide-phone"
						type="tel"
						autoComplete="off"
						placeholder="(11) 99999-0000"
						aria-describedby="guide-phone-help"
					/>
					<p className="ui-description" id="guide-phone-help">
						Campo de demonstração. Rótulo persistente, borda legível e foco
						visível.
					</p>
					<div className="ui-input-error">
						<label className="ui-label" htmlFor="guide-error">
							Exemplo de erro
						</label>
						<input
							className="ui-input"
							id="guide-error"
							type="text"
							defaultValue="11"
							aria-invalid="true"
							aria-describedby="guide-error-help"
						/>
						<p className="ui-error" id="guide-error-help">
							<span aria-hidden="true">!</span> Informe o DDD e o número
							completo.
						</p>
					</div>
				</article>
				<article className="ui-specimen">
					<span className="ui-kicker">03 / SUPERFÍCIES</span>
					<div className="ui-contact">
						<div className="ui-contact-top">
							<span className="ui-store-icon" aria-hidden="true">
								L
							</span>
							<span className="ui-contact-type">CONTATO DE EXEMPLO</span>
							<span className="ui-dot" aria-hidden="true"></span>
						</div>
						<h3>Loja do bairro</h3>
						<p>
							Um lugar para o contexto certo, com hierarquia e espaço para a
							leitura.
						</p>
						<div className="ui-contact-footer">
							<span>Solicitação fictícia</span>
							<strong>Agora</strong>
						</div>
					</div>
					<p className="ui-description">
						Superfícies se distinguem por luminosidade. A marca entra no
						detalhe.
					</p>
				</article>
				<article className="ui-specimen">
					<span className="ui-kicker">04 / FEEDBACK</span>
					<h3>Cor acompanha significado.</h3>
					<div className="ui-status-list">
						<p className="ui-status success">
							<span aria-hidden="true">✓</span> Confirmação registrada
						</p>
						<p className="ui-status warning">
							<span aria-hidden="true">!</span> Atenção ao contexto
						</p>
						<p className="ui-status error">
							<span aria-hidden="true">×</span> Não foi possível concluir
						</p>
						<p className="ui-status info">
							<span aria-hidden="true">i</span> Informação de apoio
						</p>
					</div>
					<p className="ui-description">
						Ícone e texto acompanham cada estado. As cores semânticas são
						próprias da interface.
					</p>
				</article>
			</div>
			<div className="ui-state-board chama-ui-dark">
				<div>
					<span className="ui-kicker">ESTADOS / AÇÃO PRINCIPAL</span>
					<p>Experimente também o hover e o foco pelo teclado.</p>
				</div>
				<div className="ui-state-strip">
					<figure>
						<button className="ui-button" type="button" data-state="default">
							Ação
						</button>
						<figcaption>Padrão</figcaption>
					</figure>
					<figure>
						<button className="ui-button" type="button" data-state="hover">
							Ação
						</button>
						<figcaption>Hover</figcaption>
					</figure>
					<figure>
						<button className="ui-button" type="button" data-state="pressed">
							Ação
						</button>
						<figcaption>Pressionado</figcaption>
					</figure>
					<figure>
						<button className="ui-button" type="button" data-state="focus">
							Ação
						</button>
						<figcaption>Foco</figcaption>
					</figure>
					<figure>
						<button className="ui-button" type="button" disabled>
							Indisponível
						</button>
						<figcaption>Indisponível</figcaption>
					</figure>
				</div>
			</div>
			<div className="ui-guide-footer">
				<p>
					Os papéis e estados estão documentados no kit. Os apps seguem como
					estão nesta rodada.
				</p>
				<div>
					<a href={brandAsset("kit/tokens/ui-dark.json")} download>
						Tokens escuros · JSON ↘
					</a>
					<a href={brandAsset("kit/tokens/ui-dark.css")} download>
						Tokens escuros · CSS ↘
					</a>
				</div>
			</div>
		</section>
	);
}
