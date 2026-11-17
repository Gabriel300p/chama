import { Brand } from "@chama/ui/brand";
import type { ReactNode } from "react";

export function ScreenFrame({
	title,
	subtitle,
	children,
}: {
	title: string;
	subtitle: string;
	children: ReactNode;
}) {
	return (
		<div className="overflow-hidden rounded-2xl bg-background shadow-sm">
			<div className="flex flex-wrap items-center justify-between gap-3 bg-secondary px-5 py-4 sm:px-7">
				<div className="flex min-w-0 items-center gap-3">
					<Brand variant="approved" compact linked={false} />
					<div>
						<p className="text-sm font-semibold">{title}</p>
						<p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>
					</div>
				</div>
				<span className="rounded-full bg-card px-3 py-1.5 text-xs text-muted-foreground">
					Conceito visual
				</span>
			</div>
			<div className="p-5 sm:p-8">{children}</div>
		</div>
	);
}
