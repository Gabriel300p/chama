export function ChapterLead({
	points,
	href,
}: {
	points: readonly string[];
	href: string;
}) {
	return (
		<section
			id="essencial"
			aria-label="O essencial deste capítulo"
			className="@container my-7 scroll-mt-28 rounded-xl bg-editorial-surface p-5 text-editorial-foreground sm:p-6"
		>
			<p className="mb-4 text-xs font-semibold uppercase tracking-wider text-editorial-foreground">
				O essencial
			</p>
			<ol className="m-0 grid list-none gap-5 p-0 @xl:grid-cols-3">
				{points.map((point, index) => (
					<li key={point} className="min-w-0">
						<span
							aria-hidden="true"
							className="mb-2 block font-display text-lg text-editorial-foreground"
						>
							0{index + 1}
						</span>
						<p className="m-0 text-sm leading-relaxed text-editorial-muted">
							{point}
						</p>
					</li>
				))}
			</ol>
			<a
				href={href}
				className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand-link underline underline-offset-4"
			>
				Aprofundar neste capítulo <span aria-hidden="true">↓</span>
			</a>
		</section>
	);
}
