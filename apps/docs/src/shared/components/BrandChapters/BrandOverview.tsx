import evolution from "@chama/assets/brand/evolution/02-antes-colorido.svg";
import application from "@chama/assets/brand/graphics/balcao.svg";
import curves from "@chama/assets/brand/graphics/grafismo-encontro.svg";
import logo from "@chama/assets/logos/chama-horizontal-reverso.svg";
import { Link } from "@tanstack/react-router";
import { brandLandingUrl } from "../../content/product-apps";
import { ReadingSummaries } from "../../content/reading-summaries";
import { ChapterLead } from "../ChapterLead";
import { BrandLayout } from "./BrandLayout";
import { BrandSection } from "./BrandSection";

const chapters = [
	{
		path: "/brand/identidade",
		title: "Identidade visual",
		text: "Assinaturas, proteção, cores e tipografia.",
		image: logo,
		bg: "bg-identity-teal",
		alt: "Assinatura oficial do Chama em fundo teal",
	},
	{
		path: "/brand/expressao",
		title: "Expressão",
		text: "Grafismos, imagens, ilustrações e movimento.",
		image: curves,
		bg: "bg-identity-teal",
		alt: "Linhas de encontro na paleta da marca",
	},
	{
		path: "/brand/aplicacoes",
		title: "Aplicações",
		text: "A identidade em peças digitais e físicas.",
		image: application,
		bg: "bg-identity-cream",
		alt: "Aplicação da marca em placa de balcão",
	},
	{
		path: "/brand/evolucao",
		title: "Evolução",
		text: "Três decisões que deram forma à marca.",
		image: evolution,
		bg: "bg-identity-cream",
		alt: "Comparação histórica do refinamento do símbolo",
	},
];
export function BrandOverview() {
	return (
		<BrandLayout
			title="Uma identidade para aproximar."
			description="Um guia para reconhecer, aplicar e compartilhar o Chama. As regras essenciais, os exemplos em contexto e os arquivos da versão atual, reunidos em um lugar."
			sections={[
				{ id: "identidade", label: "A marca" },
				{ id: "consulta", label: "Explore o guia" },
				{ id: "interface", label: "No produto" },
			]}
		>
			<ChapterLead points={ReadingSummaries["/brand"]} href="#identidade" />
			<BrandSection id="identidade" title="O bairro chama. A conversa começa.">
				<div className="rounded-xl bg-identity-teal px-6 py-12 sm:px-10 sm:py-16">
					<img
						className="mx-auto w-full max-w-lg"
						src={logo}
						width="856"
						height="256"
						alt="Chama, assinatura principal reversa"
					/>
				</div>
				<div className="mt-6 grid gap-5 sm:grid-cols-2">
					<p className="text-sm leading-relaxed text-muted-foreground">
						Uma chama aberta e arredondada, um nome em caixa baixa e uma voz
						próxima. A identidade nasce dos encontros entre quem está na loja e
						quem está na rua.
					</p>
					<a
						className="inline-flex min-h-11 items-center justify-start text-sm font-semibold text-brand-link underline underline-offset-4 sm:justify-end"
						href={brandLandingUrl()}
						target="_blank"
						rel="noreferrer"
					>
						Ver a marca em contexto <span aria-hidden="true">↗</span>
						<span className="sr-only"> (abre em nova aba)</span>
					</a>
				</div>
			</BrandSection>
			<BrandSection
				id="consulta"
				title="Use a marca com confiança."
				description="Comece pelo assunto de que você precisa. Cada capítulo combina exemplos visuais, orientações curtas e acesso aos arquivos."
			>
				<div className="grid gap-6 sm:grid-cols-2">
					{chapters.map((item) => (
						<Link
							key={item.path}
							to={item.path}
							className="group min-w-0 overflow-hidden rounded-xl bg-card no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
						>
							<div
								className={`flex aspect-[4/3] items-center justify-center overflow-hidden ${item.bg}`}
							>
								<img
									src={item.image}
									alt={item.alt}
									width="800"
									height="600"
									loading="lazy"
									className={
										item.path === "/brand/identidade" ||
										item.path === "/brand/evolucao"
											? "w-4/5 object-contain"
											: "h-full w-full object-cover"
									}
								/>
							</div>
							<div className="p-5">
								<div className="flex items-center justify-between gap-3">
									<h3 className="themed:font-brand-heading themed:font-display font-display text-xl font-medium text-foreground">
										{item.title}
									</h3>
									<span className="text-brand-link" aria-hidden="true">
										↗
									</span>
								</div>
								<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
									{item.text}
								</p>
							</div>
						</Link>
					))}
				</div>
			</BrandSection>
			<BrandSection
				id="interface"
				title="Da identidade ao produto."
				description="A assinatura, a paleta e as famílias tipográficas já aparecem na Central e nos apps. Os papéis de cor, estados e componentes de interface têm suas próprias orientações."
			>
				<div className="flex flex-wrap gap-x-7 gap-y-2">
					<Link
						className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
						to="/foundations"
					>
						Consultar fundamentos de interface →
					</Link>
					<Link
						className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
						to="/brand/arquivos"
					>
						Baixar os arquivos da marca →
					</Link>
				</div>
				<span id="historico" className="scroll-mt-28" />
			</BrandSection>
		</BrandLayout>
	);
}
