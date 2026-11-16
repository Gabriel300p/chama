import type { ReactNode } from "react";
import { cn } from "../../cn";

interface DashboardShellProps {
	children: ReactNode;
	sidebar: ReactNode;
	topBar: ReactNode;
	mobileNavigation?: ReactNode;
	className?: string;
	mainClassName?: string;
}
function DashboardShell({
	children,
	sidebar,
	topBar,
	mobileNavigation,
	className,
	mainClassName,
}: DashboardShellProps) {
	return (
		<div
			className={cn(
				"admin-shell flex h-dvh overflow-hidden bg-background",
				className,
			)}
		>
			{sidebar}

			<div className="flex min-h-0 flex-1 flex-col overflow-hidden">
				{topBar}
				<main
					id="app-main-scroll"
					data-scroll-restoration-id="app-main-scroll"
					className={cn("min-h-0 flex-1", mainClassName)}
				>
					{children}
				</main>
			</div>

			{mobileNavigation}
		</div>
	);
}

export { DashboardShell };
