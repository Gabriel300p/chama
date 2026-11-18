import { cn } from "@chama/ui/cn";
import {
	ChartDonutIcon,
	ChartLineUpIcon,
	CheckCircleIcon,
	ClockCounterClockwiseIcon,
	StorefrontIcon,
} from "@phosphor-icons/react";

const illustrations = {
	volume: ChartLineUpIcon,
	status: ChartDonutIcon,
	store: StorefrontIcon,
	pending: CheckCircleIcon,
	activity: ClockCounterClockwiseIcon,
};

function DashboardEmptyState({
	title,
	description,
	illustration,
	className,
}: {
	title: string;
	description: string;
	illustration: keyof typeof illustrations;
	className?: string;
}) {
	const Icon = illustrations[illustration];
	return (
		<div
			className={cn(
				"flex min-h-56 flex-col items-center justify-center px-2 py-6 text-center",
				className,
			)}
		>
			<div
				aria-hidden="true"
				className="relative mb-4 flex h-24 w-36 items-center justify-center"
			>
				<div className="absolute h-20 w-20 rounded-full bg-admin-teal/25" />
				<div className="absolute left-1 top-4 h-px w-7 bg-border" />
				<div className="absolute bottom-4 right-1 h-px w-7 bg-border" />
				<div className="absolute right-5 top-3 size-1.5 rounded-full bg-primary/60" />
				<div className="absolute bottom-3 left-5 size-1 rounded-full bg-admin-cream/40" />
				<div className="relative grid size-16 -rotate-6 place-items-center rounded-2xl border border-admin-cream/10 bg-admin-teal text-admin-cream shadow-sm">
					<Icon className="size-9" weight="duotone" />
				</div>
				<span className="absolute bottom-2 right-6 flex h-7 items-end gap-1 rounded-lg border border-border bg-card px-2 py-1.5">
					<span className="h-1 w-1 rounded-full bg-primary/50" />
					<span className="h-2 w-1 rounded-full bg-primary/75" />
					<span className="h-3 w-1 rounded-full bg-primary" />
				</span>
			</div>
			<p className="text-sm font-medium text-foreground">{title}</p>
			<p className="mt-2 max-w-60 text-xs leading-relaxed text-muted-foreground">
				{description}
			</p>
		</div>
	);
}
export { DashboardEmptyState };
