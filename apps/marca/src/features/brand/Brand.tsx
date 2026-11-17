import previousSymbol from "@chama/assets/brand/evolution/02-antes-simbolo.svg";
import { brandAsset } from "../../assets";

export function Brand() {
	return (
		<section
			className={
				"section wrap py-26.25 max-1050:py-18.75 max-650:py-15 w-[min(1280px,_calc(100%_-_112px))] mx-auto max-1050:w-[calc(100%_-_64px)] max-650:w-[calc(100%_-_40px)]"
			}
			id="marca"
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
						03 — DO CONCEITO À FORMA
					</span>
					<h2 className="themed:font-brand-heading themed:font-display">
						Mais leve.
						<br />
						Mais aberta.
					</h2>
				</div>
				<div
					className={
						"copy max-w-117.5 text-size-sm leading-[1.8] text-(--muted) [&_p_+_p]:mt-3.75 max-650:text-size-label"
					}
				>
					<p>
						A chama dá forma ao nome e ao calor do encontro. O refinamento
						manteve o contorno arredondado e trouxe uma abertura na base.
					</p>
					<p>
						Menor junto ao letreiro, o símbolo ganhou respiro. Em negativo, o
						recorte continua aberto.
					</p>
				</div>
			</div>
			<div
				className={
					"evolution grid grid-cols-[1fr_50px_1fr_1.1fr] items-center bg-(--surface) border border-solid border-(--line) mb-5 [&_figure]:pt-8.5 [&_figure]:px-2.5 [&_figure]:pb-5.75 [&_figure]:flex [&_figure]:flex-col [&_figure]:items-center [&_figure_img]:w-38.75 [&_figure_img]:h-38.75 [&_figure_img]:object-contain [&_.before_img]:opacity-62 [&_figcaption]:text-size-[8px] [&_figcaption]:tracking-[0.04em] [&_figcaption]:mt-6 [&_figcaption]:text-(--muted) max-1050:grid-cols-[1fr_35px_1fr_1fr] max-1050:[&_figure_img]:w-31.25 max-1050:[&_figure_img]:h-31.25 max-1050:[&_figcaption]:text-size-[7px] max-650:grid-cols-[1fr_25px_1fr] max-650:[&_figure]:pt-6.25 max-650:[&_figure]:px-0 max-650:[&_figure]:pb-5 max-650:[&_figure_img]:w-26.25 max-650:[&_figure_img]:h-26.25 max-650:[&_figcaption]:text-size-[6px] max-650:[&_figcaption]:tracking-normal max-650:[&_figcaption]:whitespace-nowrap max-650:[&_figcaption]:mt-4.25"
				}
			>
				<figure className="before">
					<img
						src={previousSymbol}
						width="180"
						height="180"
						loading="lazy"
						alt="Símbolo anterior com a base preenchida"
					/>
					<figcaption>ANTES / MASSA MAIS FECHADA</figcaption>
				</figure>
				<span
					className={
						"evolution-arrow text-size-[25px] text-center text-(--muted)"
					}
					aria-hidden="true"
				>
					→
				</span>
				<figure className="after">
					<img
						src={brandAsset("kit/logos/svg/chama-simbolo-colorido.svg")}
						width="180"
						height="180"
						loading="lazy"
						alt="Símbolo aprovado: arredondado, vertical e aberto na base"
					/>
					<figcaption>AGORA / ABERTURA E RESPIRO</figcaption>
				</figure>
				<div
					className={
						"evolution-detail bg-(--teal) h-full min-h-65 flex flex-col items-center justify-center gap-3.5 text-size-caption leading-[1.6] text-center [&_img]:w-30 max-1050:min-h-58.5 max-1050:[&_img]:w-25 max-650:col-span-full max-650:flex-row max-650:gap-5.75 max-650:text-left max-650:min-h-30 max-650:text-size-caption max-650:[&_img]:w-20"
					}
				>
					<img
						src={brandAsset("kit/logos/svg/chama-simbolo-branco.svg")}
						width="140"
						height="140"
						alt="Abertura preservada na versão branca"
						loading="lazy"
					/>
					<span>
						O respiro faz parte
						<br />
						do próprio desenho.
					</span>
				</div>
			</div>
			<div
				className={
					"signature pt-16.25 px-10 pb-6 bg-(--surface) border border-solid border-(--line) [&_>_img]:w-[min(710px,_88%)] [&_>_img]:mt-0 [&_>_img]:mx-auto [&_>_img]:mb-12.5 [&_>_div]:flex [&_>_div]:justify-between [&_>_div]:text-size-[9px] [&_>_div]:gap-5 [&_>_div]:text-(--muted) max-650:pt-9.25 max-650:px-3.75 max-650:pb-4.5 max-650:[&_>_img]:w-full max-650:[&_>_img]:mb-7.5 max-650:[&_>_div]:text-size-[6px] max-650:[&_>_div]:gap-3.75 max-650:[&_>_div_>_span:last-child]:max-w-30 max-650:[&_>_div_>_span:last-child]:text-right"
				}
			>
				<img
					src={brandAsset("kit/logos/svg/chama-horizontal-reverso.svg")}
					width="856"
					height="256"
					loading="lazy"
					alt="Assinatura principal: símbolo laranja e letreiro chama em letras minúsculas"
				/>
				<div>
					<span>ASSINATURA PRINCIPAL</span>
					<span>Dois “a” desenhados para a marca.</span>
				</div>
			</div>
			<div
				className={
					"signature-pair grid grid-cols-[1fr_1fr] gap-5 mt-5 [&_figure]:pt-10 [&_figure]:px-10 [&_figure]:pb-5.25 [&_img]:w-[90%] [&_img]:mt-2.5 [&_img]:mx-auto [&_img]:mb-8.5 [&_figcaption]:text-size-[8px] [&_figcaption]:tracking-[0.09em] max-1050:[&_figure]:px-6.5 max-650:gap-2.5 max-650:mt-2.5 max-650:[&_figure]:pt-5.5 max-650:[&_figure]:px-3 max-650:[&_figure]:pb-3.5 max-650:[&_img]:w-full max-650:[&_img]:mt-1.25 max-650:[&_img]:mx-auto max-650:[&_img]:mb-5 max-650:[&_figcaption]:text-size-[7px] max-650:[&_figcaption]:tracking-[0.03em]"
				}
			>
				<figure className={"on-teal bg-(--teal)"}>
					<img
						src={brandAsset("kit/logos/svg/chama-horizontal-branco.svg")}
						width="856"
						height="256"
						loading="lazy"
						alt="Logo branco sobre teal"
					/>
					<figcaption>BRANCO / TEAL</figcaption>
				</figure>
				<figure className={"on-orange bg-(--orange) text-[#121212]"}>
					<img
						src={brandAsset("kit/logos/svg/chama-horizontal-preto.svg")}
						width="856"
						height="256"
						loading="lazy"
						alt="Logo preto sobre laranja"
					/>
					<figcaption>PRETO / LARANJA</figcaption>
				</figure>
			</div>
			<div
				className={
					"rules grid grid-cols-[repeat(3,_1fr)] gap-9 text-size-caption text-(--muted) mt-8 [&_strong]:block [&_strong]:text-(--ink) [&_strong]:text-size-label [&_strong]:font-medium [&_strong]:mb-2 max-650:grid-cols-1 max-650:gap-4.75 max-650:text-size-2xs max-650:mt-6.75 max-650:[&_strong]:text-size-xs max-650:[&_strong]:mb-1.25"
				}
			>
				<p>
					<strong>Dar espaço.</strong> Proteção mínima de ¼ da altura visível do
					símbolo ao redor da assinatura.
				</p>
				<p>
					<strong>Manter a leitura.</strong> Logo horizontal a partir de 120 px;
					símbolo de uma cor a partir de 16 px.
				</p>
				<p>
					<strong>Preservar o desenho.</strong> Usar os vetores prontos, com
					proporção e abertura originais.
				</p>
			</div>
		</section>
	);
}
