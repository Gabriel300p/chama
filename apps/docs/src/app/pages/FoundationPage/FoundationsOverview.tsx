import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { FoundationChapterCard } from "./FoundationChapterCard";

export function FoundationsOverview() {
	return (
		<article
			className="mx-auto w-full max-w-6xl pb-8"
			data-foundation-page
			data-foundation-home
		>
			<header className="pb-10 pt-2 sm:pb-14">
				<p className="mb-5 text-xs font-semibold uppercase tracking-widest text-brand-link">
					Design system / Visão do sistema
				</p>
				<div className="overflow-hidden rounded-2xl border border-border bg-card text-foreground">
					<div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-3 lg:gap-12 lg:p-12">
						<div className="lg:col-span-2">
							<p className="mb-8 text-sm font-medium text-muted-foreground">
								A linguagem visual do Chama
							</p>
							<h1 className="max-w-2xl font-display text-4xl font-brand-heading leading-tight tracking-tight text-editorial sm:text-6xl">
								Uma linguagem.
								<br />
								Muitas possibilidades.
							</h1>
							<p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
								As decisões que conectam a identidade do Chama às suas
								interfaces. Uma base para dar forma, organizar informação e
								tornar cada interação reconhecível.
							</p>
						</div>
						<div className="flex flex-col justify-between gap-8 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
							<p className="font-display text-2xl leading-snug sm:text-3xl">
								Da intenção
								<br className="hidden lg:block" /> ao detalhe.
							</p>
							<p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
								Explore os fundamentos e entenda como cada escolha participa do
								conjunto.
							</p>
							<a
								href="#fundamentos"
								className="inline-flex min-h-12 w-fit items-center gap-3 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none"
							>
								Conhecer os fundamentos{" "}
								<ArrowRight size={18} aria-hidden="true" />
							</a>
						</div>
					</div>
				</div>
			</header>
			<section
				id="fundamentos"
				aria-labelledby="fundamentos-title"
				className="scroll-mt-8"
			>
				<div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
					<div>
						<p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-link">
							Explore o sistema
						</p>
						<h2
							id="fundamentos-title"
							className="font-display text-3xl font-brand-heading leading-tight sm:text-4xl"
						>
							Cada parte constrói o todo.
						</h2>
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
