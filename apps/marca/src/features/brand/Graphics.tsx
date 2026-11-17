import { brandAsset } from "../../assets";

export function Graphics() {
	return (
		<section className={"graphics-section pt-7.5 px-0 pb-0 max-650:pt-0"}>
			<div
				className={
					"wrap section-head w-[min(1280px,_calc(100%_-_112px))] mx-auto max-1050:w-[calc(100%_-_64px)] max-650:w-[calc(100%_-_40px)] grid grid-cols-[1fr_1fr] gap-[10%] items-end mb-13 max-1050:gap-[7%] max-650:grid-cols-1 max-650:gap-6 max-650:mb-8"
				}
			>
				<div>
					<span
						className={
							"eyebrow text-size-2xs tracking-[0.12em] font-semibold block mb-6.25 text-(--muted) max-650:text-size-[9px] max-650:mb-5.25"
						}
					>
						06 — SISTEMA GRÁFICO
					</span>
					<h2 className="themed:font-brand-heading themed:font-display">
						O encontro
						<br />
						se espalha.
					</h2>
				</div>
				<p
					className={
						"copy max-w-117.5 text-size-sm leading-[1.8] text-(--muted) [&_p_+_p]:mt-3.75 max-650:text-size-label"
					}
				>
					Curvas que se aproximam e a repetição do símbolo ampliam a linguagem
					da Chama. Entram em fundos e detalhes, com espaço para a mensagem
					aparecer.
				</p>
			</div>
			<div
				className={
					"graphics-grid grid grid-cols-[1.25fr_1fr] gap-6 w-[min(1280px,_calc(100%_-_112px))] m-auto items-center [&_figure]:relative [&_figure]:overflow-hidden [&_figure]:border [&_figure]:border-solid [&_figure]:border-(--line) [&_img]:w-full [&_img]:aspect-[1.4] [&_img]:object-cover [&_figcaption]:absolute [&_figcaption]:bottom-5 [&_figcaption]:left-6.25 [&_figcaption]:text-size-[8px] [&_figcaption]:tracking-wider [&_figcaption]:text-[#f5f5f5] max-1050:w-[calc(100%_-_64px)] max-750:grid-cols-[1fr_1fr] max-750:gap-4 max-650:w-[calc(100%_-_40px)] max-650:grid-cols-1 max-650:gap-4.5 max-650:[&_img]:aspect-[1.45] max-650:[&_figcaption]:text-size-[7px] max-650:[&_figcaption]:left-5"
				}
			>
				<figure>
					<img
						src={brandAsset("assets/graphics/grafismo-encontro.svg")}
						width="1448"
						height="1086"
						loading="lazy"
						alt="Linhas curvas sálvia se aproximam sobre fundo teal"
					/>
					<figcaption>01 / LINHAS DE ENCONTRO</figcaption>
				</figure>
				<figure>
					<img
						src={brandAsset("assets/graphics/padrao-chama.svg")}
						width="1448"
						height="1086"
						loading="lazy"
						alt="Padrão do símbolo teal sobre fundo grafite"
					/>
					<figcaption>02 / REPETIÇÃO COM RESPIRO</figcaption>
				</figure>
			</div>
		</section>
	);
}
