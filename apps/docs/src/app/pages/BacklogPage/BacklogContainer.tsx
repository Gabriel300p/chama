import type { ReactNode } from "react";

/** Same 1100px limit as the Central breadcrumb, reading navigation and footer. */
export function BacklogContainer({ children }: { children: ReactNode }) {
	return (
		<div
			data-backlog-container
			className="mx-auto w-full max-w-[1100px] text-foreground"
		>
			{children}
		</div>
	);
}
