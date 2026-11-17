import release from "@chama/assets/brand/release.json";
import { Link } from "@tanstack/react-router";
import { kit } from "./assets";
import { BrandLayout } from "./BrandLayout";
import { BrandSection } from "./BrandSection";

const groups = [
	{
		title: "Digital",
		items: [
			["logos/svg/chama-horizontal-colorido.svg", "Logo principal · SVG"],
			["logos/svg/chama-horizontal-reverso.svg", "Logo reverso · SVG"],
			[
				"logos/png/chama-horizontal-colorido-1600.png",
				"Logo principal · PNG transparente",
			],
			["icones/favicon.svg", "Favicon · SVG"],
			["modelos/post-editavel.svg", "Modelo de post · SVG"],
		],
	},
	{
		title: "Impressão",
		items: [
			[
				"logos/pdf/chama-horizontal-colorido.pdf",
				"Logo principal · PDF vetorial RGB",
			],
			[
				"logos/impressao-cmyk/chama-horizontal-colorido.pdf",
				"Logo principal · PDF CMYK",
			],
			["modelos/post-cmyk-referencia.pdf", "Modelo de post · PDF CMYK"],
			["modelos/slide-cmyk-referencia.pdf", "Modelo de slide · PDF CMYK"],
		],
	},
	{
		title: "Fontes e tokens",
		items: [
			["fonts/bricolage.woff2", "Bricolage Grotesque · WOFF2"],
			["fonts/manrope.woff2", "Manrope · WOFF2"],
			["tokens/tokens.json", "Paleta da marca · JSON"],
			["tokens/tokens.css", "Paleta da marca · CSS"],
		],
	},
	{
		title: "Guia e licenças",
		items: [
			["README.md", "Conteúdo e instruções"],
			["CREDITOS.md", "Créditos e licenças"],
			["style-guide.html", "Guia escuro portátil · HTML"],
			[`${release.archive}.sha256`, "Checksum do kit · SHA-256"],
		],
	},
];
export function BrandFiles() {
	return (
		<BrandLayout
			title="Pode levar. Pode chamar."
			description={`Kit ${release.version}: assinaturas, ícones, fontes, cores e aplicações editáveis. Tudo organizado para uso digital e impressão, preservando a identidade aprovada.`}
			sections={[
				{ id: "kit", label: "Kit completo" },
				{ id: "avulsos", label: "Arquivos avulsos" },
				{ id: "impressao", label: "Impressão" },
				{ id: "temas", label: "Temas de interface" },
			]}
		>
			<BrandSection id="kit" title="A identidade, reunida.">
				<div className="rounded-xl bg-identity-teal p-6 text-identity-cream sm:p-8">
					<p className="font-display text-3xl font-medium">
						Chama / Brand kit {release.version}
					</p>
					<p className="mt-4 max-w-xl text-sm leading-relaxed">
						15 assinaturas em SVG, PNGs transparentes em dois tamanhos, PDFs RGB
						e CMYK, ícones, fontes com licenças, grafismos e modelos digitais e
						impressos.
					</p>
					<a
						className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
						href={kit(release.archive)}
						download
					>
						Baixar brand kit {release.version} ↘
					</a>
				</div>
				<p className="mt-4 text-xs leading-relaxed text-muted-foreground">
					ZIP · aproximadamente 7 MB · mesmos desenhos, cores e famílias
					tipográficas aprovados. Esta revisão organiza os arquivos e a
					documentação.
				</p>
			</BrandSection>
			<BrandSection id="avulsos" title="Encontre o arquivo certo.">
				<div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
					{groups.map((group) => (
						<section key={group.title} aria-label={group.title}>
							<h3 className="themed:font-brand-heading themed:font-display border-b border-border pb-3 font-display text-xl font-medium">
								{group.title}
							</h3>
							<ul className="mt-3">
								{group.items.map(([file, label]) => (
									<li key={file}>
										<a
											className="inline-flex min-h-11 items-center py-2 text-sm leading-relaxed text-brand-link underline underline-offset-4"
											href={kit(file)}
											download
										>
											{label} ↘
										</a>
									</li>
								))}
							</ul>
						</section>
					))}
				</div>
			</BrandSection>
			<BrandSection
				id="impressao"
				title="A cor também depende do suporte."
				description="Os PDFs CMYK preservam vetores e usam o perfil identificado no manifesto do kit. Antes de produzir, combine perfil, sangria e acabamento com a gráfica e aprove uma prova. Não foi realizada prova física nem certificação PDF/X."
			/>
			<BrandSection
				id="temas"
				title="Identidade e interface, conectadas."
				description="A paleta do kit registra as cores da marca. Os temas claro e escuro da interface incluem papéis de ação, leitura, foco e estados com suas próprias regras de contraste."
			>
				<Link
					className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
					to="/foundations"
				>
					Consultar e exportar os temas atuais →
				</Link>
			</BrandSection>
		</BrandLayout>
	);
}
