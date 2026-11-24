import type { ReactNode } from "react";

export function StageIntro({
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
				className="max-w-[20ch] font-display text-[clamp(2rem,3.6vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-editorial-foreground"
			>
				{title}
			</h2>
			<div className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
				{children}
			</div>
		</div>
	);
}
