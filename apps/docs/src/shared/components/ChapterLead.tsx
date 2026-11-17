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
			className="@container my-7 scroll-mt-28 rounded-xl bg-secondary p-5 text-foreground sm:p-6"
		>
			<p className="mb-4 text-xs font-semibold uppercase tracking-wider text-foreground">
				O essencial
			</p>
			<ol className="m-0 grid list-none gap-5 p-0 @xl:grid-cols-3">
				{points.map((point, index) => (
					<li key={point} className="min-w-0">
						<span
							aria-hidden="true"
							className="mb-2 block font-display text-lg text-foreground"
						>
							0{index + 1}
						</span>
						<p className="m-0 text-sm leading-relaxed text-muted-foreground">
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
