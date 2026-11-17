import type { ReactNode } from "react";

export function FoundationBoard({
	id,
	number,
	title,
	description,
	children,
}: {
	id: string;
	number: string;
	title: string;
	description: string;
	children: ReactNode;
}) {
	return (
		<section
			id={id}
			aria-labelledby={`${id}-title`}
			className="scroll-mt-8 py-8 sm:py-12"
		>
			<div className="mb-6 grid gap-3 sm:mb-8 lg:grid-cols-2 lg:items-end lg:gap-10">
				<div>
					<p className="mb-3 font-mono text-xs text-brand-link">
						{number} / CHAMA
					</p>
					<h2 id={`${id}-title`} className="text-2xl leading-tight sm:text-3xl">
						{title}
					</h2>
				</div>
				<p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
					{description}
				</p>
			</div>
			{children}
		</section>
	);
}
