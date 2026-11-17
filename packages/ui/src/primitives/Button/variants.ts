import { cva } from "class-variance-authority";

const buttonVariants = cva(
	"min-h-11 rounded-[10px] shadow-none [&:active:not(:disabled)]:transform-[scale(0.98)] inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg text-base font-semibold transition-[background-color,color,box-shadow,transform] duration-[120ms] outline-none disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 themed:min-h-12 themed:rounded-lg themed:shadow-none themed:disabled:opacity-100 themed:disabled:bg-(--chama-ui-disabled-background) themed:disabled:text-(--chama-ui-disabled-text) themed:disabled:border themed:disabled:border-solid themed:disabled:border-(--chama-ui-border-control) themed:disabled:transform-none themed:focus-visible:outline-2 themed:focus-visible:outline-solid themed:focus-visible:outline-(--chama-ui-focus) themed:focus-visible:outline-offset-3 themed:focus-visible:shadow-none",
	{
		variants: {
			variant: {
				brand:
					"border-0 bg-primary text-primary-foreground shadow-glow hover:bg-primary-hover active:bg-primary-pressed",
				default:
					"bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 themed:bg-(--primary) themed:text-(--chama-ui-action-text) themed:hover:bg-(--chama-ui-action-hover) themed:active:bg-(--chama-ui-action-pressed)",
				destructive:
					"bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 themed:bg-(--chama-ui-error) themed:text-(--chama-ui-background)",
				outline:
					"border bg-transparent hover:bg-accent hover:text-accent-foreground dark:bg-neutral-900 dark:border-neutral-700/70 dark:hover:bg-input/50 themed:border themed:border-solid themed:border-(--chama-ui-border-control) themed:bg-transparent themed:text-(--foreground) themed:hover:bg-secondary themed:hover:text-foreground",
				secondary:
					"bg-secondary text-foreground hover:bg-accent themed:bg-(--secondary) themed:text-(--foreground)",
				ghost:
					"hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 themed:hover:bg-secondary themed:hover:text-foreground",
				link: "text-[#893d2d] underline-offset-4 hover:underline themed:text-(--chama-ui-link)",
				simple:
					"bg-secondary hover:bg-accent themed:bg-(--secondary) themed:text-(--foreground)",
			},
			size: {
				default: "px-5 py-3 text-sm",
				sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
				md: "px-5 py-3 rounded-lg text-sm has-[>svg]:px-4",
				lg: "py-4 rounded-lg text-base px-6 has-[>svg]:px-4",
				icon: "size-11 themed:w-12 themed:h-12",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	},
);

export { buttonVariants };
