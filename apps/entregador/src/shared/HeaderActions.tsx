import type { ReactNode } from "react";

export function HeaderActions({ children }: { children: ReactNode }) {
	return (
		<div className="courier-header-actions flex shrink-0 items-center gap-3">
			{children}
		</div>
	);
}
