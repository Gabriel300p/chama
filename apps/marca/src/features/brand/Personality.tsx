import { brandAsset } from "../../assets";

export function Personality() {
	return (
		<section
			className={
				"attitude w-[min(1280px,_calc(100%_-_112px))] mt-5 mx-auto mb-2.5 grid grid-cols-[0.95fr_1.05fr] gap-22.5 items-center [&_figure]:h-162.5 [&_figure]:relative [&_figure]:overflow-hidden [&_figure_>_img]:w-full [&_figure_>_img]:h-full [&_figure_>_img]:object-cover [&_figure_>_img]:object-[center_48%] [&_figcaption]:absolute [&_figcaption]:bottom-0 [&_figcaption]:left-0 [&_figcaption]:right-0 [&_figcaption]:text-size-[8px] [&_figcaption]:pt-11.25 [&_figcaption]:px-5.5 [&_figcaption]:pb-4.5 [&_figcaption]:bg-[linear-gradient(transparent,_rgba(0,_0,_0,_0.85))] [&_figcaption]:text-[#f5f5f5] [&_h2]:text-size-[clamp(55px,_6.4vw,_92px)] [&_h2]:leading-[1.01] [&_h2]:font-medium [&_p]:text-size-sm [&_p]:text-(--muted) [&_p]:leading-[1.8] [&_p]:mt-8.25 min-1600:[&_figure]:h-180 max-1050:w-[calc(100%_-_64px)] max-1050:gap-11.25 max-1050:[&_figure]:h-135 max-1050:[&_h2]:text-size-[65px] max-750:grid-cols-[1fr_1fr] max-750:gap-7.5 max-750:[&_h2]:text-size-[52px] max-750:[&_figure]:h-112.5 max-750:[&_p]:text-size-xs max-650:w-[calc(100%_-_40px)] max-650:grid-cols-1 max-650:my-0 max-650:[&_figure]:h-110 max-650:[&_h2]:text-size-[66px] max-650:[&_p]:text-size-label max-650:[&_p]:mt-6.75"
			}
			aria-labelledby="attitude-title"
		>
			<figure>
				<img
					src={brandAsset("assets/photos/loja-editorial-v21.webp")}
					width="1122"
					height="1402"
					loading="lazy"
					alt="Cena criada com IA: lojista abre a porta do seu comércio de bairro"
				/>
				<figcaption>
					O comércio abre. A rua responde. · imagem criada com IA
				</figcaption>
			</figure>
			<div
				className={
					"attitude-copy relative py-7.5 px-0 flex flex-col justify-center min-h-135 max-1050:min-h-120 max-750:min-h-107.5 max-650:min-h-0 max-650:pt-5 max-650:px-0 max-650:pb-6.25"
				}
			>
				<span
					className={
						"eyebrow text-size-2xs tracking-[0.12em] font-semibold block mb-6.25 text-(--muted) max-650:text-size-[9px] max-650:mb-5.25"
					}
				>
					02 — PERSONALIDADE
				</span>
				<h2
					className="themed:font-brand-heading themed:font-display"
					id="attitude-title"
				>
					Urbana.
					<br />
					De rua.
					<br />
					Alto astral.
				</h2>
				<p>
					O calor do laranja.
					<br />A presença do teal.
					<br />O jeito simples de chamar alguém.
				</p>
				<span
					className={
						"mini-mark absolute bottom-5 right-3.75 [&_img]:w-13 [&_img]:opacity-70 max-750:hidden"
					}
				>
					<img
						src={brandAsset("kit/logos/svg/chama-simbolo-branco.svg")}
						alt=""
						width="68"
						height="68"
						loading="lazy"
					/>
				</span>
			</div>
		</section>
	);
}
