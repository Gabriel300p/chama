import { useId, useState } from "react";
import { brandAsset } from "../../assets";

export function StyleGuide() {
	const [activated, setActivated] = useState(false);
	const [expanded, setExpanded] = useState(false);
	const contextId = useId();

	return (
		<section
			className={
				"section wrap dark-guide py-26.25 max-1050:py-18.75 max-650:py-15 w-[min(1280px,_calc(100%_-_112px))] mx-auto max-1050:w-[calc(100%_-_64px)] max-650:w-[calc(100%_-_40px)]"
			}
			id="guia-escuro"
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
						08 — STYLE GUIDE / ESCURO
					</span>
					<h2 className="themed:font-brand-heading themed:font-display">
						A cor aparece.
						<br />A informação fica.
					</h2>
				</div>
				<p
					className={
						"copy max-w-117.5 text-size-sm leading-[1.8] text-(--muted) [&_p_+_p]:mt-3.75 max-650:text-size-label"
					}
				>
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
					<i style={{ background: "#164D49" }}></i>
					<strong>Apoio</strong>
					<code>#164D49</code>
				</div>
			</div>
			<div className="ui-grid chama-ui-dark" data-ui-demo>
				<article className="ui-specimen ui-actions">
					<span className="ui-kicker">01 / AÇÕES</span>
					<h3 className="themed:font-brand-heading themed:font-display">
						Uma ação em destaque.
					</h3>
					<p className="ui-description">
						Texto escuro no laranja. As ações secundárias ficam neutras.
					</p>
					<div className="ui-button-row">
						<button
							className={
								'min-h-11 rounded-[10px] shadow-none [&:active:not(:disabled)]:transform-[scale(0.98)] ui-button themed:min-h-12 themed:rounded-lg themed:shadow-none themed:[&[data-size="icon"]]:w-12 themed:[&[data-size="icon"]]:h-12 themed:[&[data-variant="default"]]:bg-(--primary) themed:[&[data-variant="default"]]:text-(--chama-ui-action-text) themed:[&[data-variant="default"]:hover]:bg-(--chama-ui-action-hover) themed:[&[data-variant="default"]:active]:bg-(--chama-ui-action-pressed) themed:[&[data-variant="destructive"]]:bg-(--chama-ui-error) themed:[&[data-variant="destructive"]]:text-(--chama-ui-background) themed:[&[data-variant="outline"]]:border themed:[&[data-variant="outline"]]:border-solid themed:[&[data-variant="outline"]]:border-(--chama-ui-border-control) themed:[&[data-variant="outline"]]:bg-transparent themed:[&[data-variant="outline"]]:text-(--foreground) themed:[&:is([data-variant="secondary"],_[data-variant="simple"])]:bg-(--secondary) themed:[&:is([data-variant="secondary"],_[data-variant="simple"])]:text-(--foreground) themed:[&[data-variant="link"]]:text-(--chama-ui-link) themed:disabled:opacity-100 themed:disabled:bg-(--chama-ui-disabled-background) themed:disabled:text-(--chama-ui-disabled-text) themed:disabled:border themed:disabled:border-solid themed:disabled:border-(--chama-ui-border-control) themed:disabled:transform-none themed:focus-visible:outline-2 themed:focus-visible:outline-solid themed:focus-visible:outline-(--chama-ui-focus) themed:focus-visible:outline-offset-3 themed:focus-visible:shadow-none'
							}
							type="button"
							onClick={() => setActivated(true)}
							data-demo-primary
						>
							Experimentar ação <span aria-hidden="true">↗</span>
						</button>
						<button
							className={
								'min-h-11 rounded-[10px] shadow-none [&:active:not(:disabled)]:transform-[scale(0.98)] ui-button ui-secondary themed:min-h-12 themed:rounded-lg themed:shadow-none themed:[&[data-size="icon"]]:w-12 themed:[&[data-size="icon"]]:h-12 themed:[&[data-variant="default"]]:bg-(--primary) themed:[&[data-variant="default"]]:text-(--chama-ui-action-text) themed:[&[data-variant="default"]:hover]:bg-(--chama-ui-action-hover) themed:[&[data-variant="default"]:active]:bg-(--chama-ui-action-pressed) themed:[&[data-variant="destructive"]]:bg-(--chama-ui-error) themed:[&[data-variant="destructive"]]:text-(--chama-ui-background) themed:[&[data-variant="outline"]]:border themed:[&[data-variant="outline"]]:border-solid themed:[&[data-variant="outline"]]:border-(--chama-ui-border-control) themed:[&[data-variant="outline"]]:bg-transparent themed:[&[data-variant="outline"]]:text-(--foreground) themed:[&:is([data-variant="secondary"],_[data-variant="simple"])]:bg-(--secondary) themed:[&:is([data-variant="secondary"],_[data-variant="simple"])]:text-(--foreground) themed:[&[data-variant="link"]]:text-(--chama-ui-link) themed:disabled:opacity-100 themed:disabled:bg-(--chama-ui-disabled-background) themed:disabled:text-(--chama-ui-disabled-text) themed:disabled:border themed:disabled:border-solid themed:disabled:border-(--chama-ui-border-control) themed:disabled:transform-none themed:focus-visible:outline-2 themed:focus-visible:outline-solid themed:focus-visible:outline-(--chama-ui-focus) themed:focus-visible:outline-offset-3 themed:focus-visible:shadow-none'
							}
							type="button"
							data-demo-secondary
							onClick={() => setExpanded((current) => !current)}
							aria-expanded={expanded}
							aria-controls={contextId}
						>
							Ver contexto
						</button>
					</div>
					<output className={"ui-feedback block"} data-demo-feedback>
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
						className={
							'w-full min-h-12 py-3 px-4 border border-solid border-[#c7cdd5] rounded-[10px] bg-white text-(--foreground) transition-[border-color,box-shadow] duration-150 ease-[ease] text-size-base focus:border-[#9b402f] focus:shadow-[0_0_0_3px_#f16b5026] focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed [&:-webkit-autofill]:shadow-[0_0_0_100px_var(--input-autofill,_#fff)_inset] ui-input themed:bg-(--chama-ui-surface) themed:text-(--foreground) themed:border themed:border-solid themed:border-(--chama-ui-border-control) themed:rounded-lg themed:min-h-12 themed:focus:border-(--chama-ui-focus) themed:focus:outline-2 themed:focus:outline-solid themed:focus:outline-(--chama-ui-focus) themed:focus:outline-offset-3 themed:focus:shadow-none themed:[&::placeholder]:text-(--muted-foreground) themed:[&::placeholder]:opacity-100 themed:disabled:opacity-100 themed:disabled:text-(--chama-ui-disabled-text) themed:disabled:bg-(--chama-ui-disabled-background) themed:[&:-webkit-autofill]:shadow-[0_0_0_100px_var(--card)_inset] themed:[&[aria-invalid="true"]]:border-(--chama-ui-error)'
						}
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
							className={
								'w-full min-h-12 py-3 px-4 border border-solid border-[#c7cdd5] rounded-[10px] bg-white text-(--foreground) transition-[border-color,box-shadow] duration-150 ease-[ease] text-size-base focus:border-[#9b402f] focus:shadow-[0_0_0_3px_#f16b5026] focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed [&:-webkit-autofill]:shadow-[0_0_0_100px_var(--input-autofill,_#fff)_inset] ui-input themed:bg-(--chama-ui-surface) themed:text-(--foreground) themed:border themed:border-solid themed:border-(--chama-ui-border-control) themed:rounded-lg themed:min-h-12 themed:focus:border-(--chama-ui-focus) themed:focus:outline-2 themed:focus:outline-solid themed:focus:outline-(--chama-ui-focus) themed:focus:outline-offset-3 themed:focus:shadow-none themed:[&::placeholder]:text-(--muted-foreground) themed:[&::placeholder]:opacity-100 themed:disabled:opacity-100 themed:disabled:text-(--chama-ui-disabled-text) themed:disabled:bg-(--chama-ui-disabled-background) themed:[&:-webkit-autofill]:shadow-[0_0_0_100px_var(--card)_inset] themed:[&[aria-invalid="true"]]:border-(--chama-ui-error)'
							}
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
						<h3 className="themed:font-brand-heading themed:font-display">
							Loja do bairro
						</h3>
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
					<h3 className="themed:font-brand-heading themed:font-display">
						Cor acompanha significado.
					</h3>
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
						<button
							className={
								'min-h-11 rounded-[10px] shadow-none [&:active:not(:disabled)]:transform-[scale(0.98)] ui-button themed:min-h-12 themed:rounded-lg themed:shadow-none themed:[&[data-size="icon"]]:w-12 themed:[&[data-size="icon"]]:h-12 themed:[&[data-variant="default"]]:bg-(--primary) themed:[&[data-variant="default"]]:text-(--chama-ui-action-text) themed:[&[data-variant="default"]:hover]:bg-(--chama-ui-action-hover) themed:[&[data-variant="default"]:active]:bg-(--chama-ui-action-pressed) themed:[&[data-variant="destructive"]]:bg-(--chama-ui-error) themed:[&[data-variant="destructive"]]:text-(--chama-ui-background) themed:[&[data-variant="outline"]]:border themed:[&[data-variant="outline"]]:border-solid themed:[&[data-variant="outline"]]:border-(--chama-ui-border-control) themed:[&[data-variant="outline"]]:bg-transparent themed:[&[data-variant="outline"]]:text-(--foreground) themed:[&:is([data-variant="secondary"],_[data-variant="simple"])]:bg-(--secondary) themed:[&:is([data-variant="secondary"],_[data-variant="simple"])]:text-(--foreground) themed:[&[data-variant="link"]]:text-(--chama-ui-link) themed:disabled:opacity-100 themed:disabled:bg-(--chama-ui-disabled-background) themed:disabled:text-(--chama-ui-disabled-text) themed:disabled:border themed:disabled:border-solid themed:disabled:border-(--chama-ui-border-control) themed:disabled:transform-none themed:focus-visible:outline-2 themed:focus-visible:outline-solid themed:focus-visible:outline-(--chama-ui-focus) themed:focus-visible:outline-offset-3 themed:focus-visible:shadow-none'
							}
							type="button"
							data-state="default"
						>
							Ação
						</button>
						<figcaption>Padrão</figcaption>
					</figure>
					<figure>
						<button
							className={
								'min-h-11 rounded-[10px] shadow-none [&:active:not(:disabled)]:transform-[scale(0.98)] ui-button themed:min-h-12 themed:rounded-lg themed:shadow-none themed:[&[data-size="icon"]]:w-12 themed:[&[data-size="icon"]]:h-12 themed:[&[data-variant="default"]]:bg-(--primary) themed:[&[data-variant="default"]]:text-(--chama-ui-action-text) themed:[&[data-variant="default"]:hover]:bg-(--chama-ui-action-hover) themed:[&[data-variant="default"]:active]:bg-(--chama-ui-action-pressed) themed:[&[data-variant="destructive"]]:bg-(--chama-ui-error) themed:[&[data-variant="destructive"]]:text-(--chama-ui-background) themed:[&[data-variant="outline"]]:border themed:[&[data-variant="outline"]]:border-solid themed:[&[data-variant="outline"]]:border-(--chama-ui-border-control) themed:[&[data-variant="outline"]]:bg-transparent themed:[&[data-variant="outline"]]:text-(--foreground) themed:[&:is([data-variant="secondary"],_[data-variant="simple"])]:bg-(--secondary) themed:[&:is([data-variant="secondary"],_[data-variant="simple"])]:text-(--foreground) themed:[&[data-variant="link"]]:text-(--chama-ui-link) themed:disabled:opacity-100 themed:disabled:bg-(--chama-ui-disabled-background) themed:disabled:text-(--chama-ui-disabled-text) themed:disabled:border themed:disabled:border-solid themed:disabled:border-(--chama-ui-border-control) themed:disabled:transform-none themed:focus-visible:outline-2 themed:focus-visible:outline-solid themed:focus-visible:outline-(--chama-ui-focus) themed:focus-visible:outline-offset-3 themed:focus-visible:shadow-none'
							}
							type="button"
							data-state="hover"
						>
							Ação
						</button>
						<figcaption>Hover</figcaption>
					</figure>
					<figure>
						<button
							className={
								'min-h-11 rounded-[10px] shadow-none [&:active:not(:disabled)]:transform-[scale(0.98)] ui-button themed:min-h-12 themed:rounded-lg themed:shadow-none themed:[&[data-size="icon"]]:w-12 themed:[&[data-size="icon"]]:h-12 themed:[&[data-variant="default"]]:bg-(--primary) themed:[&[data-variant="default"]]:text-(--chama-ui-action-text) themed:[&[data-variant="default"]:hover]:bg-(--chama-ui-action-hover) themed:[&[data-variant="default"]:active]:bg-(--chama-ui-action-pressed) themed:[&[data-variant="destructive"]]:bg-(--chama-ui-error) themed:[&[data-variant="destructive"]]:text-(--chama-ui-background) themed:[&[data-variant="outline"]]:border themed:[&[data-variant="outline"]]:border-solid themed:[&[data-variant="outline"]]:border-(--chama-ui-border-control) themed:[&[data-variant="outline"]]:bg-transparent themed:[&[data-variant="outline"]]:text-(--foreground) themed:[&:is([data-variant="secondary"],_[data-variant="simple"])]:bg-(--secondary) themed:[&:is([data-variant="secondary"],_[data-variant="simple"])]:text-(--foreground) themed:[&[data-variant="link"]]:text-(--chama-ui-link) themed:disabled:opacity-100 themed:disabled:bg-(--chama-ui-disabled-background) themed:disabled:text-(--chama-ui-disabled-text) themed:disabled:border themed:disabled:border-solid themed:disabled:border-(--chama-ui-border-control) themed:disabled:transform-none themed:focus-visible:outline-2 themed:focus-visible:outline-solid themed:focus-visible:outline-(--chama-ui-focus) themed:focus-visible:outline-offset-3 themed:focus-visible:shadow-none'
							}
							type="button"
							data-state="pressed"
						>
							Ação
						</button>
						<figcaption>Pressionado</figcaption>
					</figure>
					<figure>
						<button
							className={
								'min-h-11 rounded-[10px] shadow-none [&:active:not(:disabled)]:transform-[scale(0.98)] ui-button themed:min-h-12 themed:rounded-lg themed:shadow-none themed:[&[data-size="icon"]]:w-12 themed:[&[data-size="icon"]]:h-12 themed:[&[data-variant="default"]]:bg-(--primary) themed:[&[data-variant="default"]]:text-(--chama-ui-action-text) themed:[&[data-variant="default"]:hover]:bg-(--chama-ui-action-hover) themed:[&[data-variant="default"]:active]:bg-(--chama-ui-action-pressed) themed:[&[data-variant="destructive"]]:bg-(--chama-ui-error) themed:[&[data-variant="destructive"]]:text-(--chama-ui-background) themed:[&[data-variant="outline"]]:border themed:[&[data-variant="outline"]]:border-solid themed:[&[data-variant="outline"]]:border-(--chama-ui-border-control) themed:[&[data-variant="outline"]]:bg-transparent themed:[&[data-variant="outline"]]:text-(--foreground) themed:[&:is([data-variant="secondary"],_[data-variant="simple"])]:bg-(--secondary) themed:[&:is([data-variant="secondary"],_[data-variant="simple"])]:text-(--foreground) themed:[&[data-variant="link"]]:text-(--chama-ui-link) themed:disabled:opacity-100 themed:disabled:bg-(--chama-ui-disabled-background) themed:disabled:text-(--chama-ui-disabled-text) themed:disabled:border themed:disabled:border-solid themed:disabled:border-(--chama-ui-border-control) themed:disabled:transform-none themed:focus-visible:outline-2 themed:focus-visible:outline-solid themed:focus-visible:outline-(--chama-ui-focus) themed:focus-visible:outline-offset-3 themed:focus-visible:shadow-none'
							}
							type="button"
							data-state="focus"
						>
							Ação
						</button>
						<figcaption>Foco</figcaption>
					</figure>
					<figure>
						<button
							className={
								'min-h-11 rounded-[10px] shadow-none [&:active:not(:disabled)]:transform-[scale(0.98)] ui-button themed:min-h-12 themed:rounded-lg themed:shadow-none themed:[&[data-size="icon"]]:w-12 themed:[&[data-size="icon"]]:h-12 themed:[&[data-variant="default"]]:bg-(--primary) themed:[&[data-variant="default"]]:text-(--chama-ui-action-text) themed:[&[data-variant="default"]:hover]:bg-(--chama-ui-action-hover) themed:[&[data-variant="default"]:active]:bg-(--chama-ui-action-pressed) themed:[&[data-variant="destructive"]]:bg-(--chama-ui-error) themed:[&[data-variant="destructive"]]:text-(--chama-ui-background) themed:[&[data-variant="outline"]]:border themed:[&[data-variant="outline"]]:border-solid themed:[&[data-variant="outline"]]:border-(--chama-ui-border-control) themed:[&[data-variant="outline"]]:bg-transparent themed:[&[data-variant="outline"]]:text-(--foreground) themed:[&:is([data-variant="secondary"],_[data-variant="simple"])]:bg-(--secondary) themed:[&:is([data-variant="secondary"],_[data-variant="simple"])]:text-(--foreground) themed:[&[data-variant="link"]]:text-(--chama-ui-link) themed:disabled:opacity-100 themed:disabled:bg-(--chama-ui-disabled-background) themed:disabled:text-(--chama-ui-disabled-text) themed:disabled:border themed:disabled:border-solid themed:disabled:border-(--chama-ui-border-control) themed:disabled:transform-none themed:focus-visible:outline-2 themed:focus-visible:outline-solid themed:focus-visible:outline-(--chama-ui-focus) themed:focus-visible:outline-offset-3 themed:focus-visible:shadow-none'
							}
							type="button"
							disabled
						>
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
