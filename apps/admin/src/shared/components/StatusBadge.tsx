import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

const badgeVariants = cva(
	"inline-flex min-h-6 items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-0.5 text-xs leading-5 font-medium",
	{
		variants: {
			tone: {
				neutral: "bg-secondary/60 text-muted-foreground",
				warning: "bg-warning/10 text-warning",
				attention: "bg-primary/5 text-warning",
				brand: "bg-admin-teal/20 text-admin-cream",
			},
		},
		defaultVariants: { tone: "neutral" },
	},
);

function StatusBadge({
	children,
	icon,
	tone,
	title,
}: VariantProps<typeof badgeVariants> & {
	children: ReactNode;
	icon?: ReactNode;
	title?: string;
}) {
	return (
		<span className={badgeVariants({ tone })} title={title}>
			{icon}
			{children}
		</span>
	);
}

export { StatusBadge };
