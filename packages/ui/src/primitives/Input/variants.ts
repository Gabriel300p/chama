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
			request:
				"min-h-13 w-full rounded-xl border-0 bg-background/55 px-4 py-3.5 text-base leading-normal text-foreground caret-primary shadow-[inset_0_1px_0_#ffffff08] outline-none transition-[background-color,box-shadow] duration-150 placeholder:text-muted-foreground/80 hover:bg-background/75 focus:bg-background/75 focus:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:ring-1 aria-invalid:ring-destructive disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none",
		},
	},
	defaultVariants: { variant: "default" },
});
export { inputVariants };
