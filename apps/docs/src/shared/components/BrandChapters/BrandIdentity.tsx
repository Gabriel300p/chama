import colorLogo from "@chama/assets/logos/chama-horizontal-colorido.svg";
import reverseLogo from "@chama/assets/logos/chama-horizontal-reverso.svg";
import colorSymbol from "@chama/assets/logos/chama-simbolo-colorido.svg";
import monoSymbol from "@chama/assets/logos/chama-simbolo-preto.svg";
import verticalLogo from "@chama/assets/logos/chama-vertical-colorido.svg";
import { Link } from "@tanstack/react-router";
import { kit } from "./assets";
import { BrandLayout } from "./BrandLayout";
import { BrandSection } from "./BrandSection";

const colors = [
	{
		name: "Laranja",
		hex: "#EA580C",
		role: "Cor principal e ação",
		className: "bg-identity-orange",
	},
	{
		name: "Teal",
		hex: "#134E4A",
		role: "Apoio e fundos",
		className: "bg-identity-teal",
	},
	{
		name: "Sálvia",
		hex: "#A7C4B5",
		role: "Detalhes e áreas de apoio",
		className: "bg-identity-sage",
	},
	{
		name: "Creme",
		hex: "#FEF3C7",
		role: "Contraste acolhedor",
		className: "bg-identity-cream",
	},
	{
		name: "Navy",
		hex: "#0F172A",
		role: "Assinatura em fundo claro",
		className: "bg-identity-navy",
	},
	{
		name: "Slate",
		hex: "#334155",
		role: "Cor de apoio",
		className: "bg-identity-slate",
	},
];
export function BrandIdentity() {
	return (
		<BrandLayout
			title="O desenho tem um porquê."
			description="As assinaturas, as cores e as famílias tipográficas que tornam o Chama reconhecível. Use os arquivos oficiais e preserve as relações entre os elementos."
			sections={[
				{ id: "logotipo", label: "Assinaturas" },
				{ id: "protecao", label: "Proteção e mínimos" },
				{ id: "cores", label: "Cores" },
				{ id: "tipografia", label: "Tipografia" },
				{ id: "cuidados", label: "Cuidados" },
			]}
		>
			<BrandSection
				id="logotipo"
				title="Uma assinatura, diferentes fundos."
				description="O símbolo fica menor junto ao nome, com abertura transparente na base. Os dois “a” são desenhos próprios do letreiro; digitar o nome na fonte não reproduz o logo."
			>
				<div className="grid gap-5 md:grid-cols-2">
					{[
						{
							src: colorLogo,
							bg: "bg-identity-cream",
							label: "Principal · fundo claro",
							file: "chama-horizontal-colorido.svg",
						},
						{
							src: reverseLogo,
							bg: "bg-identity-navy",
							label: "Reversa · fundo escuro",
							file: "chama-horizontal-reverso.svg",
						},
					].map((item) => (
						<figure
							key={item.file}
							className="overflow-hidden rounded-xl bg-card"
						>
							<div
								className={`flex aspect-[4/3] items-center justify-center px-6 ${item.bg}`}
							>
								<img
									className="w-full"
									src={item.src}
									width="856"
									height="256"
									alt={item.label}
								/>
							</div>
							<figcaption className="flex flex-wrap items-center justify-between gap-2 p-4 text-xs text-muted-foreground">
								<span>{item.label}</span>
								<a
									className="inline-flex min-h-11 items-center font-semibold text-brand-link underline underline-offset-4"
									href={kit(`logos/svg/${item.file}`)}
									download
								>
									Baixar SVG ↘
								</a>
							</figcaption>
						</figure>
					))}
				</div>
			</BrandSection>
			<BrandSection
				id="protecao"
				title="Dar espaço faz parte."
				description="Reserve ao redor da assinatura pelo menos ¼ da altura visível da chama. Preserve a proporção entre símbolo e letreiro, inclusive nas versões menores."
			>
				<div className="grid grid-cols-2 gap-4">
					{[
						{
							src: monoSymbol,
							w: 16,
							h: 16,
							label: "Símbolo monocromático",
							size: "16 px",
						},
						{
							src: colorSymbol,
							w: 32,
							h: 32,
							label: "Símbolo colorido",
							size: "32 px",
						},
						{
							src: colorLogo,
							w: 120,
							h: 36,
							label: "Assinatura horizontal",
							size: "120 px",
						},
						{
							src: verticalLogo,
							w: 100,
							h: 103,
							label: "Assinatura vertical",
							size: "100 px",
						},
					].map((item) => (
						<figure className="rounded-xl bg-card p-4" key={item.label}>
							<div className="flex h-36 items-center justify-center rounded-lg bg-identity-cream">
								<img
									src={item.src}
									width={item.w}
									height={item.h}
									alt={`${item.label} na largura mínima de ${item.size}`}
								/>
							</div>
							<figcaption className="pt-4 text-xs leading-relaxed text-muted-foreground">
								{item.label}
								<strong className="mt-1 block text-sm text-foreground">
									Largura mínima: {item.size}
								</strong>
							</figcaption>
						</figure>
					))}
				</div>
			</BrandSection>
			<BrandSection
				id="cores"
				title="Cor com intenção."
				description="Laranja como protagonista. Teal no apoio. Creme e sálvia trazem respiro; navy e slate sustentam a composição."
			>
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{colors.map((color) => (
						<figure
							key={color.hex}
							className="overflow-hidden rounded-xl bg-card"
						>
							<div className={`h-24 ${color.className}`} aria-hidden="true" />
							<figcaption className="p-4">
								<strong className="block text-sm text-foreground">
									{color.name}
								</strong>
								<code className="mt-1 block text-xs text-muted-foreground">
									{color.hex}
								</code>
								<p className="mt-2 text-xs leading-relaxed text-muted-foreground">
									{color.role}
								</p>
							</figcaption>
						</figure>
					))}
				</div>
				<p className="mt-5 text-sm leading-relaxed text-muted-foreground">
					O laranja-luz #F5A261 pertence apenas à camada interna da chama. Para
					textos pequenos, use navy sobre laranja. Branco sobre laranja não
					oferece contraste suficiente.
				</p>
				<Link
					className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
					to="/foundations/colors"
				>
					Consultar cores e estados da interface →
				</Link>
			</BrandSection>
			<BrandSection
				id="tipografia"
				title="Duas famílias. Uma voz."
				description="Bricolage Grotesque nos títulos; Manrope na leitura. As fontes são locais, com licença OFL incluída no kit."
			>
				<div className="grid gap-5 md:grid-cols-2">
					<div className="rounded-xl bg-card p-6">
						<p className="text-xs text-muted-foreground">
							Bricolage Grotesque / títulos
						</p>
						<p className="mt-6 font-display text-4xl font-medium leading-tight tracking-tight">
							Perto faz
							<br />
							diferença.
						</p>
						<p className="mt-6 text-xs text-muted-foreground">
							Aa Bb Cc · 0123456789 · á é í ó ú ç
						</p>
						<a
							className="mt-3 inline-flex min-h-11 items-center text-sm text-brand-link underline underline-offset-4"
							href={kit("fonts/bricolage.woff2")}
							download
						>
							Baixar Bricolage · WOFF2 ↘
						</a>
					</div>
					<div className="rounded-xl bg-card p-6">
						<p className="text-xs text-muted-foreground">Manrope / leitura</p>
						<p className="mt-6 text-2xl leading-relaxed">
							Pode chamar.
							<br />A gente conversa.
						</p>
						<p className="mt-6 text-xs text-muted-foreground">
							Informação direta, com espaço para entender.
						</p>
						<a
							className="mt-3 inline-flex min-h-11 items-center text-sm text-brand-link underline underline-offset-4"
							href={kit("fonts/manrope.woff2")}
							download
						>
							Baixar Manrope · WOFF2 ↘
						</a>
					</div>
				</div>
			</BrandSection>
			<BrandSection id="cuidados" title="Preservar o que faz reconhecer.">
				<ul className="grid gap-4 text-sm leading-relaxed text-muted-foreground sm:grid-cols-2">
					<li>
						Use a versão adequada ao fundo, mantendo contraste e área de
						proteção.
					</li>
					<li>
						Preserve cores, proporções e a abertura transparente da chama.
					</li>
					<li>
						Mantenha o letreiro em vetor, com seus dois “a” personalizados.
					</li>
					<li>
						Evite distorcer, inclinar ou acrescentar efeitos ao desenho da
						assinatura.
					</li>
				</ul>
			</BrandSection>
		</BrandLayout>
	);
}
