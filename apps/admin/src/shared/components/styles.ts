import { cva } from "class-variance-authority";

const panel = "rounded-2xl bg-card p-5 sm:p-6";
const sectionHeading = "font-display text-lg font-[550] tracking-tight";
const secondary = "text-sm text-muted-foreground";
const textLink =
	"inline-flex min-h-12 shrink-0 items-center gap-2 text-sm font-semibold text-foreground underline-offset-4 hover:underline focus-visible:rounded";
const statusVariants = cva(
	"inline-flex items-center gap-1.5 text-xs font-medium",
	{
		variants: {
			status: {
				pending: "text-[var(--status-pending)]",
				attended: "text-[var(--status-attended)]",
			},
		},
	},
);
export { panel, sectionHeading, secondary, textLink, statusVariants };
