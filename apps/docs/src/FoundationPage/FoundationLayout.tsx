import { ArrowRight } from "@phosphor-icons/react";
import { Link, useLocation } from "@tanstack/react-router";
import { FoundationChapters } from "./content";
import type { FoundationLayoutProps } from "./types";

export function FoundationLayout({
	label = "Fundamentos",
	title,
	description,
	sections,
	children,
}: FoundationLayoutProps) {
	const path = useLocation({ select: (location) => location.pathname });
	return (
		<article className="mx-auto w-full max-w-6xl pb-8" data-foundation-page>
			<header className="pb-8 pt-2 sm:pb-10">
				<p className="mb-5 text-xs font-semibold uppercase tracking-widest text-brand-link">
					Chama · Design system / {label}
				</p>
				<h1 className="max-w-4xl text-editorial">
					<span className="block text-4xl leading-tight tracking-tight sm:text-6xl">
						{title}
					</span>
				</h1>
				<p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
					{description}
				</p>
			</header>
			<nav
				aria-label="Capítulos do design system"
				className="flex flex-wrap gap-x-6 border-y border-border py-2 text-xs sm:text-sm"
			>
				{FoundationChapters.map((chapter) => (
					<Link
						key={chapter.path}
						to={chapter.path}
						activeOptions={{ exact: true }}
						aria-current={path === chapter.path ? "page" : undefined}
						className="inline-flex min-h-11 items-center font-medium text-muted-foreground underline-offset-8 transition-colors hover:text-foreground motion-reduce:transition-none aria-[current=page]:text-brand-link aria-[current=page]:underline"
					>
						{chapter.label}
					</Link>
				))}
			</nav>
			<nav
				aria-label="Nesta prancha"
				className="flex flex-wrap gap-x-5 gap-y-1 pt-5 text-xs text-muted-foreground"
			>
				{sections.map((section, index) => (
					<a
						href={`#${section.id}`}
						key={section.id}
						className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:text-foreground hover:underline"
					>
						<span className="font-mono text-brand-link" aria-hidden="true">
							{String(index + 1).padStart(2, "0")}
						</span>
						{section.label}
					</a>
				))}
			</nav>
			{children}
			<footer className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-border pt-5 text-sm">
				<Link
					to="/brand/identidade"
					className="inline-flex min-h-11 items-center gap-3 text-brand-link underline underline-offset-4"
				>
					Conhecer a identidade da marca <ArrowRight aria-hidden="true" />
				</Link>
				<Link
					to={path === "/components" ? "/foundations" : "/components"}
					className="inline-flex min-h-11 items-center gap-3 text-brand-link underline underline-offset-4"
				>
					{path === "/components"
						? "Voltar aos fundamentos"
						: "Ver o sistema em uso"}
					<ArrowRight aria-hidden="true" />
				</Link>
			</footer>
		</article>
	);
}
