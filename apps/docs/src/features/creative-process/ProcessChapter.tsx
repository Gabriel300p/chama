import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { ProcessChapterContent } from "./content";
export function ProcessChapter({
	chapter,
	number,
	children,
}: {
	chapter: ProcessChapterContent;
	number: number;
	children?: ReactNode;
}) {
	return (
		<section
			id={chapter.id}
			aria-labelledby={`${chapter.id}-title`}
			className="scroll-mt-28 border-t border-border py-12 sm:py-18"
		>
			<div className="grid gap-6 lg:grid-cols-[150px_minmax(0,1fr)] lg:gap-10">
				<p className="text-xs font-semibold uppercase tracking-widest text-editorial">
					<span className="mb-2 block font-display text-4xl font-medium tracking-tight text-editorial-foreground">
						{String(number).padStart(2, "0")}
					</span>
					{chapter.label}
				</p>
				<div className="min-w-0">
					<h2
						id={`${chapter.id}-title`}
						className="max-w-3xl font-display text-3xl font-brand-heading leading-tight tracking-tight text-editorial-foreground sm:text-4xl"
					>
						{chapter.title}
					</h2>
					<p className="mt-6 max-w-[66ch] text-lg leading-relaxed text-foreground">
						{chapter.intro}
					</p>
					<p className="mt-5 max-w-[76ch] text-base leading-[1.8] text-muted-foreground">
						{chapter.body}
					</p>
					{children}
					<details className="mt-8 border-t border-border">
						<summary className="min-h-12 cursor-pointer py-4 text-sm font-semibold text-foreground">
							A decisão e o que ela mudou
						</summary>
						<dl className="grid gap-6 pb-6 text-sm leading-relaxed sm:grid-cols-2">
							<div>
								<dt className="font-semibold text-editorial">
									Decisão registrada
								</dt>
								<dd className="mt-2 text-muted-foreground">
									{chapter.decision}
								</dd>
							</div>
							<div>
								<dt className="font-semibold text-editorial">
									Consequência na entrega
								</dt>
								<dd className="mt-2 text-muted-foreground">{chapter.result}</dd>
							</div>
						</dl>
						<p className="pb-5 text-xs leading-relaxed text-muted-foreground">
							Base documental: {chapter.evidence}
						</p>
					</details>
					<Link
						to={chapter.source}
						className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-link underline underline-offset-4"
					>
						{chapter.sourceLabel}
						<span aria-hidden="true">↗</span>
					</Link>
				</div>
			</div>
		</section>
	);
}
