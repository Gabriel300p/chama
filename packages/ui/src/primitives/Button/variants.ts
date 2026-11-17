import { cva } from "class-variance-authority";

const buttonVariants = cva(
	"inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg text-base font-semibold transition-[background-color,color,box-shadow,transform] duration-[120ms] outline-none disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
	{
		variants: {
			variant: {
				brand:
					"border-0 bg-primary text-primary-foreground shadow-glow hover:bg-primary-hover active:bg-primary-pressed",
				default:
					"bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
				destructive:
					"bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
				outline:
					"border bg-transparent hover:bg-accent hover:text-accent-foreground dark:bg-neutral-900 dark:border-neutral-700/70 dark:hover:bg-input/50",
				secondary: "bg-secondary text-foreground hover:bg-accent",
				ghost:
					"hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
				link: "text-[#893d2d] underline-offset-4 hover:underline",
				simple: "bg-secondary hover:bg-accent",
			},
			size: {
				default: "px-5 py-3 text-sm",
				sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
				md: "px-5 py-3 rounded-lg text-sm has-[>svg]:px-4",
				lg: "py-4 rounded-lg text-base px-6 has-[>svg]:px-4",
				icon: "size-11",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	},
);

export { buttonVariants };
