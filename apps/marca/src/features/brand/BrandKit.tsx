import release from "@chama/assets/brand/release.json";
import { brandAsset } from "../../assets";

export function BrandKit() {
	return (
		<section
			className={
				"kit section wrap border-t [border-top-style:solid] border-t-(--line) py-26.25 max-1050:py-18.75 max-650:py-15 w-[min(1280px,_calc(100%_-_112px))] mx-auto max-1050:w-[calc(100%_-_64px)] max-650:w-[calc(100%_-_40px)]"
			}
			id="kit"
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
						09 — ARQUIVOS DA MARCA
					</span>
					<h2 className="themed:font-brand-heading themed:font-display">
						Pode levar.
						<br />
						Pode chamar.
					</h2>
				</div>
				<div
					className={
						"copy max-w-117.5 text-size-sm leading-[1.8] text-(--muted) [&_p_+_p]:mt-3.75 max-650:text-size-label"
					}
				>
					<p>
						A identidade reunida em um só lugar: logos, cores, fontes, grafismos
						e artes editáveis das aplicações.
					</p>
					<a
						className={
							"download-button flex justify-between items-center gap-12.5 mt-6.25 py-3.75 px-5.25 bg-(--orange) text-[#121212] no-underline text-size-label font-[650] max-w-91.25 hover:bg-[#f07630] [&_>_span]:text-size-[23px] [&_>_span]:leading-none max-650:max-w-none max-650:text-size-xs max-650:mt-5.25"
						}
						href={brandAsset(`kit/${release.archive}`)}
						download
					>
						Baixar brand kit <span aria-hidden="true">↘</span>
					</a>
					<span className={"download-note text-size-[9px] block mt-2.5"}>
						ZIP · versão {release.version} · símbolo aprovado
					</span>
				</div>
			</div>
			<div
				className={
					"kit-index grid grid-cols-[repeat(3,_1fr)] gap-10 [&_>_div]:border-t [&_>_div]:[border-top-style:solid] [&_>_div]:border-t-(--line) [&_>_div]:pt-5.25 [&_>_div_>_span]:text-size-[9px] [&_>_div_>_span]:text-(--muted) [&_h3]:text-size-[23px] [&_h3]:mt-5.25 [&_h3]:mx-0 [&_h3]:mb-3.25 [&_p]:text-size-caption [&_p]:max-w-75 [&_p]:min-h-11.25 [&_p]:text-(--muted) [&_a]:text-size-caption [&_a]:inline-flex [&_a]:items-center [&_a]:gap-5 [&_a]:min-h-11 [&_a]:mt-3 max-1050:gap-6.25 max-650:grid-cols-1 max-650:gap-6.25 max-650:[&_h3]:mt-3.5 max-650:[&_p]:min-h-0 max-650:[&_p]:max-w-none max-650:[&_a]:mt-1.5"
				}
			>
				<div>
					<span>01</span>
					<h3 className="themed:font-brand-heading themed:font-display">
						Logo e ícones
					</h3>
					<p>Vetores, PNGs transparentes, PDFs vetoriais e ícones.</p>
					<a
						href={brandAsset("kit/logos/svg/chama-horizontal-colorido.svg")}
						download
					>
						Logo principal · SVG <span aria-hidden="true">↘</span>
					</a>
				</div>
				<div>
					<span>02</span>
					<h3 className="themed:font-brand-heading themed:font-display">
						Cor e tipografia
					</h3>
					<p>Tokens de cor, Bricolage Grotesque e Manrope com licenças.</p>
					<a href={brandAsset("kit/tokens/tokens.json")} download>
						Tokens · JSON <span aria-hidden="true">↘</span>
					</a>
				</div>
				<div>
					<span>03</span>
					<h3 className="themed:font-brand-heading themed:font-display">
						Grafismos e aplicações
					</h3>
					<p>Artes em SVG e mockups digitais preparados para novas telas.</p>
					<a href={brandAsset("kit/style-guide.html")}>
						Guia escuro · HTML <span aria-hidden="true">↗</span>
					</a>
					<br />
					<a href={brandAsset("kit/README.md")}>
						Conteúdo e instruções <span aria-hidden="true">↗</span>
					</a>
				</div>
			</div>
		</section>
	);
}
