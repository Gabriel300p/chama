import { cn } from "@chama/ui/cn";
import { useLocation } from "@tanstack/react-router";
import { ChapterLead } from "../../../shared/components/ChapterLead";
import { ReadingSummaries } from "../../../shared/content/reading-summaries";
import { DocSection } from "./DocSection";
import type { DocPageProps } from "./types";

function DocPage({
	category,
	title,
	description,
	sections,
	wide = false,
}: DocPageProps) {
	const path = useLocation({ select: (location) => location.pathname });
	const summary = ReadingSummaries[path];
	return (
		<div
			data-wide={wide}
			className={cn(
				"docs-page mx-auto grid max-w-275 grid-cols-[minmax(0,780px)_160px] gap-12 max-1250:grid-cols-1 max-1250:gap-0",
				wide && "grid-cols-1",
			)}
		>
			<article className="min-w-0">
				<header
					className={cn(
						"docs-heading border-0 px-0 pb-10 pt-2 max-1250:pb-6 max-760:pt-0",
						wide && "pb-6",
					)}
				>
					<p className="docs-eyebrow mb-4 text-size-xs font-bold leading-[1.6] tracking-[0.06em] text-(--central-editorial)">
						{category}
					</p>
					<h1
						className={cn(
							"max-w-[22ch] font-display font-brand-heading text-size-[clamp(32px,3.5vw,50px)] leading-[1.1] tracking-[-0.035em] text-balance text-(--central-editorial-foreground) max-760:text-size-[34px]",
							wide && "max-w-[26ch]",
						)}
					>
						{title}
					</h1>
					<p className="docs-lead mt-6 max-w-[66ch] text-size-lg leading-[1.75] text-muted-foreground max-760:text-size-base">
						{description}
					</p>
					{summary && (
						<ChapterLead
							points={summary}
							href={`#${sections[0]?.id ?? "content"}`}
						/>
					)}
					<details
						className={cn(
							"docs-mobile-toc mt-6 border-t border-border [border-top-style:solid]",
							wide ? "block" : "hidden max-1250:block",
						)}
					>
						<summary className="min-h-12 cursor-pointer py-3.5 text-size-label font-[650]">
							Neste capítulo{" "}
							<span className="ml-3 text-size-xs font-normal text-muted-foreground">
								{sections.length} seções
							</span>
						</summary>
						<nav className="grid pb-2" aria-label="Índice do capítulo">
							{sections.map((section) => (
								<a
									key={section.id}
									href={`#${section.id}`}
									className="block min-h-11 px-1 py-2.5 text-size-label leading-[1.7] text-(--docs-link)"
								>
									{section.title}
								</a>
							))}
						</nav>
					</details>
				</header>
				{sections.map((section) => (
					<DocSection key={section.id} section={section} />
				))}
			</article>
			<aside className={cn("docs-toc max-1250:hidden", wide && "hidden")}>
				<nav
					className="sticky top-28 border-l border-border pl-5 [border-left-style:solid]"
					aria-label="Nesta página"
				>
					<p className="mb-3 text-size-xs font-bold text-foreground">
						Nesta página
					</p>
					{sections.map((section) => (
						<a
							key={section.id}
							href={`#${section.id}`}
							className="block px-0 py-2.25 text-size-xs leading-normal text-muted-foreground hover:text-foreground hover:underline"
						>
							{section.title}
						</a>
					))}
				</nav>
			</aside>
		</div>
	);
}
export { DocPage };
