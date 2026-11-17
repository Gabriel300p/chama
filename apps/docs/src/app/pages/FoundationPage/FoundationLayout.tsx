import type { FoundationLayoutProps } from "./types";

export function FoundationLayout({
	label = "Fundamentos",
	title,
	description,
	children,
}: FoundationLayoutProps) {
	return (
		<article className="mx-auto w-full max-w-6xl pb-8" data-foundation-page>
			<header className="border-b border-border pb-8 pt-2 sm:pb-10">
				<p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-link">
					Design system / {label}
				</p>
				<h1 className="max-w-4xl text-editorial">
					<span className="block text-4xl leading-tight tracking-tight sm:text-5xl">
						{title}
					</span>
				</h1>
				<p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
					{description}
				</p>
			</header>
			{children}
		</article>
	);
}
