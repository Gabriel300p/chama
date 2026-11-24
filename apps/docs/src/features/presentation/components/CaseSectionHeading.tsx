import type { ReactNode } from "react";

export function CaseSectionHeading({
	id,
	eyebrow,
	title,
	children,
}: {
	id: string;
	eyebrow: string;
	title: ReactNode;
	children: ReactNode;
}) {
	return (
		<div>
			<p className="mb-5 text-xs font-semibold uppercase tracking-wider text-editorial">
				{eyebrow}
			</p>
			<h2
				id={id}
				className="max-w-[28ch] font-display text-[clamp(1.75rem,3vw,2.75rem)] font-medium leading-[1.12] tracking-tight text-editorial-foreground"
			>
				{title}
			</h2>
			<div className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
				{children}
			</div>
		</div>
	);
}
