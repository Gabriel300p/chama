import type { ReactNode } from "react";
export function BrandSection({
	id,
	title,
	description,
	children,
}: {
	id: string;
	title: string;
	description?: string;
	children?: ReactNode;
}) {
	return (
		<section id={id} className="scroll-mt-28 pb-12 last:pb-0 sm:pb-16">
			<h2 className="themed:font-brand-heading themed:font-display font-display text-2xl font-medium tracking-tight sm:text-3xl">
				{title}
			</h2>
			{description && (
				<p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
					{description}
				</p>
			)}
			{children && <div className="mt-6">{children}</div>}
		</section>
	);
}
