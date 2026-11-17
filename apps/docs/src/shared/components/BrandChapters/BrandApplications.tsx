import { kit } from "./assets";
import { BrandDevice } from "./BrandDevice";
import { BrandLayout } from "./BrandLayout";
import { BrandSection } from "./BrandSection";

const applications = [
	["mockup-celular", "Celular"],
	["mockup-tablet", "Tablet"],
	["balcao", "Placa de balcão"],
	["vitrine", "Adesivo de vitrine"],
	["camiseta", "Camiseta"],
	["bolsa", "Bolsa de entrega"],
	["cartazes", "Cartazes"],
	["posts", "Conteúdo social"],
];
export function BrandApplications() {
	return (
		<BrandLayout
			title="Da tela para a rua."
			description="Oito aplicações conceituais de uma mesma identidade. Exemplos para orientar novas peças, com artes editáveis e dispositivos preparados para receber outras telas."
			sections={[
				{ id: "cenas", label: "Aplicações" },
				{ id: "adaptar", label: "Novas peças" },
			]}
		>
			<BrandSection id="cenas" title="A marca no bairro.">
				<div className="grid gap-x-6 gap-y-8 md:grid-cols-2">
					{applications.map(([file, title]) => (
						<figure className="min-w-0" key={file}>
							<div className="overflow-hidden rounded-xl">
								{file.startsWith("mockup-") ? (
									<BrandDevice tablet={file === "mockup-tablet"} />
								) : (
									<img
										className="aspect-[4/3] w-full object-cover"
										src={kit(`aplicacoes/${file}.svg`)}
										width="1448"
										height="1086"
										loading="lazy"
										alt={`${title}: aplicação conceitual da marca Chama em base criada com IA`}
									/>
								)}
							</div>
							<figcaption className="flex flex-wrap items-center justify-between gap-2 pt-3">
								<h3 className="themed:font-brand-heading themed:font-display text-sm font-semibold">
									{title}
								</h3>
								<a
									className="inline-flex min-h-11 items-center text-xs text-brand-link underline underline-offset-4"
									href={kit(
										file.startsWith("mockup-")
											? "aplicacoes/mockups-digitais.html"
											: `aplicacoes/${file}.svg`,
									)}
									download={!file.startsWith("mockup-")}
								>
									{file.startsWith("mockup-")
										? "Ver modelo digital · HTML"
										: "Arte editável · SVG"}{" "}
									{file.startsWith("mockup-") ? "↗" : "↘"}
								</a>
							</figcaption>
						</figure>
					))}
				</div>
			</BrandSection>
			<BrandSection
				id="adaptar"
				title="Prepare a próxima peça."
				description="Use os SVGs editáveis para preservar a identidade em vetor. Os dispositivos exibem arte de apresentação; substitua o conteúdo mantendo o enquadramento. Fotografias e bases foram criadas com IA."
			>
				<p className="text-sm leading-relaxed text-muted-foreground">
					Para impressão, confirme medidas, sangria, material e perfil de cor
					com a gráfica. Os PDFs CMYK do kit são uma referência de conversão,
					sem prova física realizada.
				</p>
				<div className="mt-4 flex flex-wrap gap-x-6">
					<a
						className="inline-flex min-h-11 items-center text-sm text-brand-link underline underline-offset-4"
						href={kit("modelos/post-editavel.svg")}
						download
					>
						Modelo de post · SVG ↘
					</a>
					<a
						className="inline-flex min-h-11 items-center text-sm text-brand-link underline underline-offset-4"
						href={kit("modelos/slide-editavel.svg")}
						download
					>
						Modelo de slide · SVG ↘
					</a>
				</div>
			</BrandSection>
		</BrandLayout>
	);
}
