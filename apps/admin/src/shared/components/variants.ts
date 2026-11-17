import { cva } from "class-variance-authority";

const statusVariants = cva(
	"inline-flex items-center gap-1.5 text-xs font-medium",
	{
		variants: {
			status: {
				pending: "text-[var(--status-pending)]",
				awaiting_store: "text-primary",
				closed: "rounded-full bg-admin-teal px-2.5 py-1 text-admin-cream",
			},
		},
	},
);
export { statusVariants };
