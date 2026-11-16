import { cva } from "class-variance-authority";

const panel = "rounded-3xl bg-card p-5 shadow-admin-shell sm:p-6";
const sectionHeading = "font-display text-lg font-[650] tracking-tight";
const secondary = "text-sm text-muted-foreground";
const textLink =
	"inline-flex min-h-12 shrink-0 items-center gap-2 text-sm font-semibold text-foreground underline-offset-4 hover:underline focus-visible:rounded";
const dialogOverlay =
	"fixed inset-0 z-50 bg-black/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 duration-[260ms]";
const dialogContent =
	"fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-32px)] w-[min(600px,calc(100%-24px))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-[28px] bg-card bg-admin-warm p-6 text-foreground shadow-admin-warm outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95 duration-[320ms] ease-[cubic-bezier(.22,1,.36,1)] sm:p-8";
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
export {
	panel,
	sectionHeading,
	secondary,
	textLink,
	statusVariants,
	dialogOverlay,
	dialogContent,
};
