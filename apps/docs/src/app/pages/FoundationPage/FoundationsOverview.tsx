import { ArrowUpRight } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { FoundationChapterCard } from "./FoundationChapterCard";

export function FoundationsOverview() {
	return (
		<article
			className="mx-auto w-full max-w-6xl pb-8"
			data-foundation-page
			data-foundation-home
		>
			<section
				id="fundamentos"
				aria-labelledby="fundamentos-title"
				className="scroll-mt-8"
			>
				<div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
					<div>
						<h1
							id="fundamentos-title"
							className="font-display text-3xl font-brand-heading leading-tight sm:text-4xl"
						>
							Explore o sistema
						</h1>
						<p className="mt-3 text-base text-muted-foreground">
							Cada parte constrói o todo.
						</p>
					</div>
					<p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
						Cinco fundamentos, conectados pela mesma identidade.
					</p>
				</div>
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
					<FoundationChapterCard chapter="colors" />
					<FoundationChapterCard chapter="typography" />
					<FoundationChapterCard chapter="layout" />
					<FoundationChapterCard chapter="iconography" />
					<FoundationChapterCard chapter="interaction" />
				</div>
			</section>
			<aside
				aria-labelledby="identidade-title"
				className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-8 sm:mt-14"
			>
				<div className="max-w-xl">
					<h2 id="identidade-title" className="text-base font-semibold">
						A identidade é o ponto de partida.
					</h2>
					<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
						A história, as assinaturas e a expressão do Chama estão em Marca.
					</p>
				</div>
				<Link
					to="/brand"
					className="inline-flex min-h-12 items-center gap-3 text-sm font-semibold text-brand-link underline underline-offset-4"
				>
					Conhecer a marca <ArrowUpRight size={18} aria-hidden="true" />
				</Link>
			</aside>
		</article>
	);
}
