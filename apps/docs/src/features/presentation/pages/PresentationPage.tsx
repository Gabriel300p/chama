import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { ConstructionJourney } from "../components/ConstructionJourney";
import { DecisionsAndDesign } from "../components/DecisionsAndDesign";
import { ImplementationAndNext } from "../components/ImplementationAndNext";
import { PresentationHero } from "../components/PresentationHero";
import { ProblemAndMaterials } from "../components/ProblemAndMaterials";
import { ProductExperience } from "../components/ProductExperience";
import { PresentationSections, RepositoryUrl } from "../content";

export function PresentationPage() {
	return (
		<div className="mx-auto w-full max-w-275 text-foreground" data-presentation>
			<PresentationHero />
			<nav
				aria-label="Explorar o case"
				className="sticky top-20 z-20 border-y border-border bg-background/95 py-2 backdrop-blur-sm"
			>
				<div className="flex gap-1 overflow-x-auto">
					{PresentationSections.map((section) => (
						<a
							key={section.id}
							href={`#${section.id}`}
							className="inline-flex min-h-11 shrink-0 items-center rounded-lg px-3 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring motion-reduce:transition-none"
						>
							{section.label}
						</a>
					))}
				</div>
			</nav>
			<ProblemAndMaterials />
			<ConstructionJourney />
			<ProductExperience />
			<DecisionsAndDesign />
			<ImplementationAndNext />
			<footer className="border-t border-border pb-4 pt-8">
				<p className="font-display text-xl font-semibold">
					Materiais para aprofundar a conversa
				</p>
				<div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
					<Link
						to="/apresentacao/processo"
						className="flex min-h-14 items-center justify-between gap-3 rounded-xl bg-card px-4 py-3 text-sm font-semibold text-brand-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
					>
						Processo e evidências <ArrowUpRightIcon aria-hidden="true" />
					</Link>
					<Link
						to="/product/delivery"
						className="flex min-h-14 items-center justify-between gap-3 rounded-xl bg-card px-4 py-3 text-sm font-semibold text-brand-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
					>
						Versão publicada <ArrowUpRightIcon aria-hidden="true" />
					</Link>
					<a
						href={RepositoryUrl}
						className="flex min-h-14 items-center justify-between gap-3 rounded-xl bg-card px-4 py-3 text-sm font-semibold text-brand-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
					>
						Código do projeto <ArrowUpRightIcon aria-hidden="true" />
					</a>
					<Link
						to="/preparacao-wefit"
						className="flex min-h-14 items-center justify-between gap-3 rounded-xl bg-card px-4 py-3 text-sm font-semibold text-brand-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
					>
						Preparação WeFit <ArrowUpRightIcon aria-hidden="true" />
					</Link>
				</div>
				<p className="mt-6 text-xs leading-relaxed text-muted-foreground">
					Fontes do case: briefing original, primeiros documentos versionados,
					regras canônicas, conversas selecionadas do Codex e commits. As
					referências estão vinculadas às respectivas partes do percurso.
				</p>
			</footer>
		</div>
	);
}
