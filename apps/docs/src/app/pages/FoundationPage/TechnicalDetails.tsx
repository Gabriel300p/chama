import { CaretDown } from "@phosphor-icons/react";
import type { ReactNode } from "react";

export function TechnicalDetails({
	children,
	title = "Ver detalhes técnicos",
}: {
	children: ReactNode;
	title?: string;
}) {
	return (
		<details className="group mt-6 rounded-xl border border-border bg-card">
			<summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
				{title}
				<CaretDown
					aria-hidden="true"
					className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
				/>
			</summary>
			<div className="min-w-0 border-t border-border p-4 text-sm leading-relaxed text-muted-foreground sm:p-6">
				{children}
			</div>
		</details>
	);
}
