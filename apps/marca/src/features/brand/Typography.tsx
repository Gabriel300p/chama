export function Typography() {
	return (
		<section
			className={
				"section wrap type-section py-26.25 max-1050:py-18.75 max-650:py-15 w-[min(1280px,_calc(100%_-_112px))] mx-auto max-1050:w-[calc(100%_-_64px)] max-650:w-[calc(100%_-_40px)] border-t [border-top-style:solid] border-t-(--line)"
			}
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
						05 — TIPOGRAFIA
					</span>
					<h2 className="themed:font-brand-heading themed:font-display">
						Tem voz.
						<br />
						Tem clareza.
					</h2>
				</div>
				<p
					className={
						"copy max-w-117.5 text-size-sm leading-[1.8] text-(--muted) [&_p_+_p]:mt-3.75 max-650:text-size-label"
					}
				>
					Bricolage Grotesque traz personalidade aos títulos. Manrope organiza a
					leitura, os detalhes e a informação.
				</p>
			</div>
			<div
				className={
					"type-grid grid grid-cols-[1.25fr_1fr] gap-[8%] max-1050:gap-[5%] max-650:grid-cols-1 max-650:gap-8.75"
				}
			>
				<div>
					<span
						className={
							"type-name block text-size-[9px] tracking-wider mb-8.5 text-(--muted) max-650:mb-6.25 max-650:text-size-[8px]"
						}
					>
						BRICOLAGE GROTESQUE / TÍTULOS
					</span>
					<p
						className={
							"big-type font-medium text-size-[clamp(55px,_6.5vw,_94px)] leading-[1.02] font-[family-name:Bricolage,_sans-serif] tracking-[-0.055em] max-650:text-size-[65px]"
						}
					>
						Perto faz
						<br />
						diferença.
					</p>
					<p
						className={
							"alphabet font-[450] text-size-[23px] leading-[1.6] font-[family-name:Bricolage,_sans-serif] text-(--muted) mt-7.25 max-650:text-size-xl max-650:mt-5.75"
						}
					>
						Aa Bb Cc Dd Ee Ff Gg
						<br />
						0123456789 · á é í ó ú ç
					</p>
				</div>
				<div
					className={
						"body-specimen border-l [border-left-style:solid] border-l-(--line) pl-10 [&_>_p:not(.body-large)]:text-size-label [&_>_p:not(.body-large)]:text-(--muted) [&_>_p:not(.body-large)]:max-w-92.5 max-1050:pl-7.5 max-650:border-0 max-650:border-t max-650:border-solid max-650:border-t-(--line) max-650:pt-6.75 max-650:px-0 max-650:pb-0"
					}
				>
					<span
						className={
							"type-name block text-size-[9px] tracking-wider mb-8.5 text-(--muted) max-650:mb-6.25 max-650:text-size-[8px]"
						}
					>
						MANROPE / TEXTOS
					</span>
					<p
						className={
							"body-large font-normal text-size-[34px] leading-tight font-[family-name:Manrope,_sans-serif] tracking-[-0.04em] mb-6 max-1050:text-size-[29px] max-650:text-size-[31px]"
						}
					>
						Pode chamar.
						<br />A gente conversa.
					</p>
					<p>
						Texto direto, informação organizada e uma leitura que acompanha o
						ritmo de quem está no balcão ou na rua.
					</p>
					<div
						className={
							"weights flex gap-5 text-size-[9px] pt-7.5 flex-wrap text-(--muted) max-650:pt-5.75"
						}
					>
						<span>Regular 400</span>
						<span>Medium 500</span>
						<strong>Bold 700</strong>
					</div>
				</div>
			</div>
		</section>
	);
}
