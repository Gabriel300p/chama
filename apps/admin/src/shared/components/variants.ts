import { cva } from "class-variance-authority";

const statusVariants = cva(
	"inline-flex items-center gap-1.5 text-xs font-medium",
	{
		variants: {
			status: {
				pending: "text-[var(--status-pending)]",
				attended: "text-[var(--status-attended)]",
				dismissed: "text-muted-foreground",
			},
		},
	},
);
export { statusVariants };
