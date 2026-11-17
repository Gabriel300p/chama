import { kit } from "./assets";
export function BrandDevice({ tablet }: { tablet: boolean }) {
	return (
		<div
			className={
				'docs-brand-device relative aspect-[4_/_3] overflow-hidden rounded-lg [&_>_img]:w-full [&_>_img]:h-full [&_>_img]:object-cover [&_[data-screen-slot]]:absolute [&_[data-screen-slot]]:flex [&_[data-screen-slot]]:flex-col [&_[data-screen-slot]]:items-center [&_[data-screen-slot]]:justify-center [&_[data-screen-slot]]:gap-[10%] [&_[data-screen-slot]]:bg-[#121212] [&_[data-screen-slot]]:text-[#f5f5f5] [&_[data-screen-slot]]:p-[4%] [&_[data-screen-slot]]:overflow-hidden [&[data-device="phone"]_[data-screen-slot]]:left-[35.98%] [&[data-device="phone"]_[data-screen-slot]]:top-[5.39%] [&[data-device="phone"]_[data-screen-slot]]:w-[27.68%] [&[data-device="phone"]_[data-screen-slot]]:h-[82.7%] [&[data-device="phone"]_[data-screen-slot]]:rounded-[11%_/_5%] [&[data-device="tablet"]_[data-screen-slot]]:left-[20.15%] [&[data-device="tablet"]_[data-screen-slot]]:top-[21.27%] [&[data-device="tablet"]_[data-screen-slot]]:w-[59.7%] [&[data-device="tablet"]_[data-screen-slot]]:h-[49.75%] [&[data-device="tablet"]_[data-screen-slot]]:rounded-[2%_/_3%] [&_[data-screen-slot]_img]:w-[90%] [&_[data-screen-slot]_img]:h-auto [&_[data-screen-slot]_p]:font-[550] [&_[data-screen-slot]_p]:text-size-[2cqw] [&_[data-screen-slot]_p]:leading-[1.4] [&_[data-screen-slot]_p]:font-[family-name:"Manrope_Variable",_sans-serif] [&_[data-screen-slot]_p]:m-0 [&_[data-screen-slot]_p]:text-center'
			}
			data-device={tablet ? "tablet" : "phone"}
		>
			<img
				src={kit(`aplicacoes/${tablet ? "tablet" : "celular"}-restaurado.webp`)}
				width="1448"
				height="1086"
				loading="lazy"
				alt={
					tablet
						? "Tablet no balcão, em base criada com IA"
						: "Celular na mão do entregador, em base criada com IA"
				}
			/>
			<div data-screen-slot>
				<img
					src={kit("logos/svg/chama-horizontal-reverso.svg")}
					width="856"
					height="256"
					alt="chama"
					loading="lazy"
				/>
				<p>
					{tablet ? "A conversa começa aqui." : "Gente perto. Conversa aberta."}
				</p>
			</div>
		</div>
	);
}
