import { useLocation } from "@tanstack/react-router";
import { ChapterLead } from "../ChapterLead";
import { ReadingSummaries } from "../content/reading-summaries";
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
		<div className="docs-page" data-wide={wide}>
			<article>
				<header className="docs-heading">
					<p className="docs-eyebrow">{category}</p>
					<h1>{title}</h1>
					<p className="docs-lead">{description}</p>
					{summary && (
						<ChapterLead
							points={summary}
							href={`#${sections[0]?.id ?? "content"}`}
						/>
					)}
					<details className="docs-mobile-toc">
						<summary>
							Neste capítulo <span>{sections.length} seções</span>
						</summary>
						<nav aria-label="Índice do capítulo">
							{sections.map((section) => (
								<a key={section.id} href={`#${section.id}`}>
									{section.title}
								</a>
							))}
						</nav>
					</details>
				</header>
				{sections.map((section) => (
					<section
						className="docs-section scroll-mt-28"
						id={section.id}
						key={section.id}
					>
						<h2>{section.title}</h2>
						{section.content}
					</section>
				))}
			</article>
			<aside className="docs-toc">
				<nav aria-label="Nesta página">
					<p>Nesta página</p>
					{sections.map((section) => (
						<a key={section.id} href={`#${section.id}`}>
							{section.title}
						</a>
					))}
				</nav>
			</aside>
		</div>
	);
}
export { DocPage };
