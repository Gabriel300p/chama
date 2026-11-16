import { cva } from "class-variance-authority";

const inputVariants = cva("", {
	variants: {
		variant: {
			default: "",
			form: "",
			search:
				"min-h-12 w-full rounded-xl border-0 bg-field text-foreground outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
			login: "",
			filled:
				"min-h-12 w-full rounded-xl border-0 bg-field px-4 py-3 text-base text-foreground outline-none transition-shadow placeholder:text-muted-foreground focus:shadow-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring aria-invalid:ring-1 aria-invalid:ring-destructive disabled:opacity-60",
		},
	},
	defaultVariants: { variant: "default" },
});
export { inputVariants };
