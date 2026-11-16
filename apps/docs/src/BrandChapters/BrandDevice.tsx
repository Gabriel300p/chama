import { kit } from "./assets";
export function BrandDevice({ tablet }: { tablet: boolean }) {
	return (
		<div
			className="docs-brand-device"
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
