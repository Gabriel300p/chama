import type { ReactNode } from "react";
import { memo } from "react";
import { cn } from "../cn";

interface AppHomeHeaderProps {
	className?: string;
	greeting: string;
	rightSlot?: ReactNode;
	userName?: string | null;
}

function getDisplayName(name?: string | null): string | null {
	if (!name) return null;
	if (name.includes("@")) return null;

	return name.split(" ")[0] || name;
}

const AppHomeHeader = memo(function AppHomeHeader({
	className,
	greeting,
	rightSlot,
	userName,
}: AppHomeHeaderProps) {
	const displayName = getDisplayName(userName);
	const title = displayName ? `${greeting}, ${displayName}!` : `${greeting}!`;

	return (
		<div
			className={cn(
				"flex w-full items-center justify-between gap-3",
				className,
			)}
		>
			<div className="min-w-0 flex-1 pr-1">
				<h1 className="max-760:text-size-2xl themed:font-brand-heading themed:font-display text-foreground truncate text-left text-xl font-semibold">
					{title}
				</h1>
			</div>

			{rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
		</div>
	);
});

export { AppHomeHeader };

export type { AppHomeHeaderProps };
