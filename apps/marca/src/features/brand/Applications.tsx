import { brandAsset } from "../../assets";
import { DeviceMockup } from "../../shared/components/DeviceMockup";

export function Applications() {
	return (
		<section
			className={
				"applications pb-20 [&_>_.section-head]:pb-0 max-650:[&_>_.section-head]:pb-0 max-650:pb-13.75"
			}
			id="aplicacoes"
		>
			<div
				className={
					"section wrap section-head py-26.25 max-1050:py-18.75 max-650:py-15 w-[min(1280px,_calc(100%_-_112px))] mx-auto max-1050:w-[calc(100%_-_64px)] max-650:w-[calc(100%_-_40px)] grid grid-cols-[1fr_1fr] gap-[10%] items-end mb-13 max-1050:gap-[7%] max-650:grid-cols-1 max-650:gap-6 max-650:mb-8"
				}
			>
				<div>
					<span
						className={
							"eyebrow text-size-2xs tracking-[0.12em] font-semibold block mb-6.25 text-(--muted) max-650:text-size-[9px] max-650:mb-5.25"
						}
					>
						07 — A MARCA NO BAIRRO
					</span>
					<h2 className="themed:font-brand-heading themed:font-display">
						Da tela
						<br />
						para a rua.
					</h2>
				</div>
				<p
					className={
						"copy max-w-117.5 text-size-sm leading-[1.8] text-(--muted) [&_p_+_p]:mt-3.75 max-650:text-size-label"
					}
				>
					Uma mesma identidade em diferentes encontros: na mão, no balcão, na
					vitrine e no caminho.
				</p>
			</div>
			<div
				className={
					"device-pair grid grid-cols-[1fr_1fr] gap-7 w-[min(1280px,_calc(100%_-_112px))] mt-0 mx-auto mb-14.5 items-start [&_>_figure:nth-child(2)]:mt-22.5 [&_figcaption]:flex [&_figcaption]:justify-between [&_figcaption]:items-start [&_figcaption]:gap-5 [&_figcaption]:pt-4.25 [&_figcaption]:px-0 [&_figcaption]:pb-0 [&_figcaption]:text-size-[8px] [&_figcaption]:tracking-[0.04em] [&_figcaption]:text-(--muted) [&_figcaption_>_span:last-child]:text-right [&_figcaption_>_span:last-child]:tracking-normal max-1050:w-[calc(100%_-_64px)] max-1050:[&_>_figure:nth-child(2)]:mt-15 max-750:gap-5 max-750:[&_figcaption]:text-size-[7px] max-750:[&_figcaption]:gap-2.5 max-750:[&_figcaption]:flex-col max-750:[&_figcaption_>_span:last-child]:text-left max-650:w-[calc(100%_-_40px)] max-650:grid-cols-1 max-650:gap-8 max-650:mb-10.5 max-650:[&_>_figure:nth-child(2)]:mt-0 max-650:[&_figcaption]:pt-3.5 max-650:[&_figcaption]:px-0 max-650:[&_figcaption]:pb-0 max-650:[&_figcaption]:text-size-[7px] max-650:[&_figcaption]:gap-2.5 max-650:[&_figcaption]:flex-row max-650:[&_figcaption_>_span:first-child]:max-w-47.5 max-650:[&_figcaption_>_span:last-child]:text-right"
				}
			>
				<figure>
					<DeviceMockup device="phone" id="mockup-entregador" />
					<figcaption>
						<span>01 / NA MÃO DE QUEM ESTÁ NA RUA</span>
						<span>Celular · arte de apresentação</span>
					</figcaption>
				</figure>
				<figure>
					<DeviceMockup device="tablet" id="mockup-loja" />
					<figcaption>
						<span>02 / DO LADO DE DENTRO DO BALCÃO</span>
						<span>Tablet · arte de apresentação</span>
					</figcaption>
				</figure>
			</div>
			<div
				className={
					"application-pair grid grid-cols-[1fr_1fr] gap-7 w-[min(1280px,_calc(100%_-_112px))] mt-0 mx-auto mb-14.5 items-start [&_figcaption]:flex [&_figcaption]:justify-between [&_figcaption]:items-start [&_figcaption]:gap-5 [&_figcaption]:pt-4.25 [&_figcaption]:px-0 [&_figcaption]:pb-0 [&_figcaption]:text-size-[8px] [&_figcaption]:tracking-[0.04em] [&_figcaption]:text-(--muted) [&_figcaption_>_span:last-child]:text-right [&_figcaption_>_span:last-child]:tracking-normal [&_img]:w-full [&_>_figure:nth-child(2)]:mt-13.75 max-1050:w-[calc(100%_-_64px)] max-750:gap-5 max-750:[&_figcaption]:text-size-[7px] max-750:[&_figcaption]:gap-2.5 max-750:[&_figcaption]:flex-col max-750:[&_figcaption_>_span:last-child]:text-left max-650:w-[calc(100%_-_40px)] max-650:grid-cols-1 max-650:gap-8 max-650:mb-10.5 max-650:[&_>_figure:nth-child(2)]:mt-0 max-650:[&_figcaption]:pt-3.5 max-650:[&_figcaption]:px-0 max-650:[&_figcaption]:pb-0 max-650:[&_figcaption]:text-size-[7px] max-650:[&_figcaption]:gap-2.5 max-650:[&_figcaption]:flex-row max-650:[&_figcaption_>_span:first-child]:max-w-47.5 max-650:[&_figcaption_>_span:last-child]:text-right"
				}
			>
				<figure>
					<img
						src={brandAsset("assets/graphics/balcao.svg")}
						width="1448"
						height="1086"
						loading="lazy"
						alt="Placa de balcão creme com logo e mensagem Precisou? Chama."
					/>
					<figcaption>
						<span>03 / UM CONVITE À CONVERSA</span>
						<span>Placa de balcão</span>
					</figcaption>
				</figure>
				<figure>
					<img
						src={brandAsset("assets/graphics/vitrine.svg")}
						width="1448"
						height="1086"
						loading="lazy"
						alt="Adesivo laranja na vitrine: Gente do bairro. Aqui a gente chama."
					/>
					<figcaption>
						<span>04 / PRESENÇA NO COMÉRCIO LOCAL</span>
						<span>Adesivo de vitrine</span>
					</figcaption>
				</figure>
			</div>
			<div
				className={
					"statement w-[min(1280px,_calc(100%_-_112px))] mt-3.75 mx-auto mb-20 border-y [border-top-style:solid] [border-bottom-style:solid] border-y-(--line) py-13.75 px-0 min-h-65 relative flex flex-col justify-center overflow-hidden [&_>_span]:text-size-2xs [&_>_span]:tracking-[0.12em] [&_>_span]:text-(--muted) [&_>_p]:font-medium [&_>_p]:text-size-[clamp(66px,_8.5vw,_125px)] [&_>_p]:leading-[1.1] [&_>_p]:font-[family-name:Bricolage,_sans-serif] [&_>_p]:tracking-[-0.065em] [&_>_p]:relative [&_>_p]:z-1 [&_>_p_>_span]:text-(--orange) [&_>_img]:absolute [&_>_img]:right-10 [&_>_img]:top-12 [&_>_img]:w-40 [&_>_img]:h-40 [&_>_img]:opacity-30 max-1050:w-[calc(100%_-_64px)] max-1050:[&_>_img]:right-6.25 max-1050:[&_>_img]:w-35 max-1050:[&_>_img]:top-16.25 max-650:w-[calc(100%_-_40px)] max-650:py-8.75 max-650:min-h-52.5 max-650:mt-2.5 max-650:mx-auto max-650:mb-11.25 max-650:[&_>_span]:text-size-[8px] max-650:[&_>_p]:text-size-7xl max-650:[&_>_img]:w-25 max-650:[&_>_img]:h-25 max-650:[&_>_img]:top-8.75 max-650:[&_>_img]:right-0 max-650:[&_>_img]:opacity-8"
				}
			>
				<span>É DE GENTE.</span>
				<p>
					É de perto<span>.</span>
				</p>
				<img
					src={brandAsset("kit/logos/svg/chama-simbolo-branco.svg")}
					alt=""
					width="210"
					height="210"
					loading="lazy"
				/>
			</div>
			<div
				className={
					"application-pair grid grid-cols-[1fr_1fr] gap-7 w-[min(1280px,_calc(100%_-_112px))] mt-0 mx-auto mb-14.5 items-start [&_figcaption]:flex [&_figcaption]:justify-between [&_figcaption]:items-start [&_figcaption]:gap-5 [&_figcaption]:pt-4.25 [&_figcaption]:px-0 [&_figcaption]:pb-0 [&_figcaption]:text-size-[8px] [&_figcaption]:tracking-[0.04em] [&_figcaption]:text-(--muted) [&_figcaption_>_span:last-child]:text-right [&_figcaption_>_span:last-child]:tracking-normal [&_img]:w-full [&_>_figure:nth-child(2)]:mt-13.75 max-1050:w-[calc(100%_-_64px)] max-750:gap-5 max-750:[&_figcaption]:text-size-[7px] max-750:[&_figcaption]:gap-2.5 max-750:[&_figcaption]:flex-col max-750:[&_figcaption_>_span:last-child]:text-left max-650:w-[calc(100%_-_40px)] max-650:grid-cols-1 max-650:gap-8 max-650:mb-10.5 max-650:[&_>_figure:nth-child(2)]:mt-0 max-650:[&_figcaption]:pt-3.5 max-650:[&_figcaption]:px-0 max-650:[&_figcaption]:pb-0 max-650:[&_figcaption]:text-size-[7px] max-650:[&_figcaption]:gap-2.5 max-650:[&_figcaption]:flex-row max-650:[&_figcaption_>_span:first-child]:max-w-47.5 max-650:[&_figcaption_>_span:last-child]:text-right"
				}
			>
				<figure>
					<img
						src={brandAsset("assets/graphics/camiseta.svg")}
						width="1448"
						height="1086"
						loading="lazy"
						alt="Camiseta teal no cabide, com aplicação do logo branco no peito"
					/>
					<figcaption>
						<span>05 / IDENTIDADE QUE VESTE</span>
						<span>Camiseta</span>
					</figcaption>
				</figure>
				<figure>
					<img
						src={brandAsset("assets/graphics/bolsa.svg")}
						width="1448"
						height="1086"
						loading="lazy"
						alt="Bolsa de entregador laranja com logo preto e mensagem A conversa começa aqui."
					/>
					<figcaption>
						<span>06 / NO RITMO DA RUA</span>
						<span>Bolsa de entrega</span>
					</figcaption>
				</figure>
			</div>
			<figure
				className={
					"wide-application [&_figcaption]:flex [&_figcaption]:justify-between [&_figcaption]:items-start [&_figcaption]:gap-5 [&_figcaption]:pt-4.25 [&_figcaption]:px-0 [&_figcaption]:pb-0 [&_figcaption]:text-size-[8px] [&_figcaption]:tracking-[0.04em] [&_figcaption]:text-(--muted) [&_figcaption_>_span:last-child]:text-right [&_figcaption_>_span:last-child]:tracking-normal w-[min(1280px,_calc(100%_-_112px))] mt-5 mx-auto mb-16.25 [&_>_img]:w-full [&_>_img]:max-h-212.5 [&_>_img]:object-contain [&.social]:w-[min(1060px,_calc(100%_-_112px))] [&.social]:mb-0 max-1050:w-[calc(100%_-_64px)] max-1050:[&.social]:w-[calc(100%_-_90px)] max-650:w-[calc(100%_-_40px)] max-650:[&.social]:w-[calc(100%_-_40px)] max-650:[&_figcaption]:pt-3.5 max-650:[&_figcaption]:px-0 max-650:[&_figcaption]:pb-0 max-650:[&_figcaption]:text-size-[7px] max-650:[&_figcaption]:gap-2.5 max-650:[&_figcaption]:flex-row max-650:mb-10 max-650:[&_>_img]:aspect-[4_/_3] max-650:[&_>_img]:object-contain"
				}
			>
				<img
					src={brandAsset("assets/graphics/cartazes.svg")}
					width="1448"
					height="1086"
					loading="lazy"
					alt="Dois cartazes em parede de concreto: O bairro chama e É daqui. É de perto."
				/>
				<figcaption>
					<span>07 / O BAIRRO COMO PONTO DE ENCONTRO</span>
					<span>Cartazes</span>
				</figcaption>
			</figure>
			<figure
				className={
					"wide-application social [&_figcaption]:flex [&_figcaption]:justify-between [&_figcaption]:items-start [&_figcaption]:gap-5 [&_figcaption]:pt-4.25 [&_figcaption]:px-0 [&_figcaption]:pb-0 [&_figcaption]:text-size-[8px] [&_figcaption]:tracking-[0.04em] [&_figcaption]:text-(--muted) [&_figcaption_>_span:last-child]:text-right [&_figcaption_>_span:last-child]:tracking-normal w-[min(1280px,_calc(100%_-_112px))] mt-5 mx-auto mb-16.25 [&_>_img]:w-full [&_>_img]:max-h-212.5 [&_>_img]:object-contain [&.social]:w-[min(1060px,_calc(100%_-_112px))] [&.social]:mb-0 max-1050:w-[calc(100%_-_64px)] max-1050:[&.social]:w-[calc(100%_-_90px)] max-650:w-[calc(100%_-_40px)] max-650:[&.social]:w-[calc(100%_-_40px)] max-650:[&_figcaption]:pt-3.5 max-650:[&_figcaption]:px-0 max-650:[&_figcaption]:pb-0 max-650:[&_figcaption]:text-size-[7px] max-650:[&_figcaption]:gap-2.5 max-650:[&_figcaption]:flex-row max-650:mb-10 max-650:[&_>_img]:aspect-[4_/_3] max-650:[&_>_img]:object-contain"
				}
			>
				<img
					src={brandAsset("assets/graphics/posts.svg")}
					width="1448"
					height="1086"
					loading="lazy"
					alt="Três posts da marca: A loja chama; Perto faz diferença; O contexto certo."
				/>
				<figcaption>
					<span>08 / A CONVERSA CONTINUA</span>
					<span>Conteúdo social</span>
				</figcaption>
			</figure>
		</section>
	);
}
