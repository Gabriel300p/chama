import release from "@chama/assets/brand/release.json";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { kit } from "./assets";

export function BrandLayout({
	title,
	description,
	sections,
	children,
}: {
	title: string;
	description: string;
	sections: { id: string; label: string }[];
	children: ReactNode;
}) {
	return (
		<article className="mx-auto w-full max-w-[1100px] pb-10">
			<header className="pt-4 pb-10 sm:pb-12">
				<div className="flex flex-wrap items-center justify-between gap-4 text-xs">
					<span className="font-semibold text-editorial">
						Chama / Guia da marca
					</span>
					<a
						className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand-link underline underline-offset-4"
						href={kit(release.archive)}
						download
					>
						Baixar kit {release.version} <span aria-hidden="true">↘</span>
					</a>
				</div>
				<h1 className="max-760:text-size-2xl themed:font-brand-heading themed:font-display text-editorial-foreground mt-4 max-w-4xl font-display text-4xl font-medium tracking-tight sm:text-5xl">
					{title}
				</h1>
				<p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
					{description}
				</p>
			</header>
			<div className="grid min-w-0 gap-10 xl:grid-cols-[minmax(0,1fr)_9rem] xl:gap-12">
				<div className="min-w-0">{children}</div>
				<aside className="order-first xl:order-last">
					<nav
						aria-label="Neste capítulo de marca"
						className="flex flex-wrap gap-x-5 gap-y-1 text-xs xl:sticky xl:top-28 xl:flex-col xl:gap-2"
					>
						<p className="hidden pb-2 font-semibold text-foreground xl:block">
							Neste capítulo
						</p>
						{sections.map((section) => (
							<a
								className="inline-flex min-h-11 items-center text-muted-foreground underline-offset-4 hover:text-brand-link hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
								href={`#${section.id}`}
								key={section.id}
							>
								{section.label}
							</a>
						))}
					</nav>
				</aside>
			</div>
			<footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
				<span>Kit {release.version} · identidade C — Assinatura</span>
				<Link
					to="/brand/arquivos"
					className="inline-flex min-h-11 items-center text-brand-link underline underline-offset-4"
				>
					Arquivos e licenças →
				</Link>
			</footer>
		</article>
	);
}
