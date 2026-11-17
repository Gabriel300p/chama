import { brandAsset } from "../../assets";

export function Hero() {
	return (
		<section
			className={
				"hero wrap grid grid-cols-[0.8fr_1.2fr] gap-[35px_55px] items-center pt-16.25 pb-0 [&_h1]:text-size-[clamp(60px,_6.6vw,_100px)] [&_h1]:leading-[0.99] [&_h1]:font-medium [&_h1]:tracking-[-0.06em] [&_h1_>_span]:text-(--orange) min-1600:pt-22.5 min-1600:[&_h1]:text-size-[110px] max-1050:gap-7.5 max-1050:pt-10 max-1050:[&_h1]:text-size-[74px] max-750:grid-cols-1 max-750:gap-7 max-750:[&_h1]:text-size-[82px] max-650:pt-7 max-650:[&_h1]:text-size-[82px] max-360:[&_h1]:text-size-7xl w-[min(1280px,_calc(100%_-_112px))] mx-auto max-1050:w-[calc(100%_-_64px)] max-650:w-[calc(100%_-_40px)]"
			}
			aria-labelledby="hero-title"
		>
			<div
				className={
					"hero-copy pt-3.75 px-0 pb-11.25 [&_.eyebrow]:flex [&_.eyebrow]:items-center [&_.eyebrow]:gap-2.5 [&_.eyebrow]:mb-11.5 [&_.eyebrow]:text-size-[9px] [&_.eyebrow_i]:inline-block [&_.eyebrow_i]:w-1.5 [&_.eyebrow_i]:h-1.5 [&_.eyebrow_i]:bg-(--orange) [&_.eyebrow_i]:rounded-full max-1050:[&_.eyebrow]:mb-7.5 max-750:pt-2 max-750:px-0 max-750:pb-0 max-750:[&_.eyebrow]:mb-7"
				}
			>
				<span
					className={
						"eyebrow text-size-2xs tracking-[0.12em] font-semibold block mb-6.25 text-(--muted) max-650:text-size-[9px] max-650:mb-5.25"
					}
				>
					<i></i> CHAMA / IDENTIDADE VISUAL
				</span>
				<h1
					className="themed:font-brand-heading themed:font-display"
					id="hero-title"
				>
					O bairro
					<br />
					chama<span>.</span>
				</h1>
				<p
					className={
						"hero-lead font-[450] text-size-[clamp(23px,_2.5vw,_36px)] leading-tight font-[family-name:Bricolage,_sans-serif] tracking-[-0.035em] mt-5.75 max-1050:text-size-[26px] max-750:text-size-3xl max-750:mt-4.25 max-360:text-size-[27px]"
					}
				>
					A conversa começa.
				</p>
				<p
					className={
						"hero-description text-size-label text-(--muted) leading-[1.8] mt-7.5 max-1050:text-size-xs max-750:text-size-label max-750:mt-5.5 max-650:[&_br]:hidden"
					}
				>
					Uma marca para aproximar quem está
					<br />
					no balcão de quem está na rua.
				</p>
				<a
					href="#projeto"
					className={
						"hero-link inline-flex items-center gap-7.5 text-size-caption no-underline border-b [border-bottom-style:solid] border-b-[#737373] py-3.25 mt-8.25 min-h-11 [&_>_span]:text-size-[19px] [&_>_span]:text-(--orange) hover:border-(--orange) max-1050:mt-5.5 max-750:mt-4"
					}
				>
					Conheça a identidade <span aria-hidden="true">↗</span>
				</a>
			</div>
			<figure
				className={
					"hero-photo border border-solid border-(--line) p-3 bg-(--surface) [&_>_img]:w-full [&_>_img]:aspect-[4_/_3] [&_>_img]:object-contain [&_figcaption]:flex [&_figcaption]:justify-between [&_figcaption]:gap-3 [&_figcaption]:text-size-[8px] [&_figcaption]:tracking-wider [&_figcaption]:pt-4 [&_figcaption]:pb-1.25 [&_figcaption]:text-(--muted) max-1050:p-2.25 max-1050:[&_figcaption]:text-size-[7px] max-750:p-2.5 max-750:[&_figcaption]:text-size-[8px] max-650:[&_figcaption]:text-size-[6px] max-650:[&_figcaption]:tracking-[0.03em]"
				}
			>
				<img
					src={brandAsset("assets/photos/hero-bairro-v21.webp")}
					width="1448"
					height="1086"
					alt="Cena criada com IA: entregador pedala pelo bairro, com mochila laranja e o ambiente em movimento"
					fetchPriority="high"
				/>
				<figcaption>
					<span>NO RITMO DO BAIRRO.</span>
					<span>01 / FOTOGRAFIA EDITORIAL</span>
				</figcaption>
			</figure>
			<div
				className={
					"hero-foot col-span-full flex justify-between gap-5 py-6.75 px-0 border-b [border-bottom-style:solid] border-b-(--line) text-size-[8px] tracking-[0.08em] text-(--muted) mt-5 max-1050:mt-0 max-750:mt-0 max-750:py-5.5 max-650:text-size-[7px] max-650:tracking-[0.035em] max-650:gap-5 max-650:[&_>_span:last-child]:text-right max-650:[&_>_span:last-child]:max-w-27.5 max-360:text-size-[6px]"
				}
			>
				<span>ESTRATÉGIA · IDENTIDADE · DIGITAL & RUA</span>
				<span>GABRIEL ANDRADE / 2026</span>
			</div>
		</section>
	);
}
