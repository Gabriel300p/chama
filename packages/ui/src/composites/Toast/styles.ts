import { cva } from "class-variance-authority";

const toastVariants = cva(
	"relative flex w-full items-start gap-3 overflow-hidden rounded-xl rounded-bl-sm bg-card p-4 shadow-xl ring-1 ring-border/60 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in motion-safe:data-[state=open]:slide-in-from-right-4 motion-reduce:animate-none",
	{
		variants: {
			type: {
				success: "text-success",
				error: "text-destructive",
				warning: "text-warning",
				info: "text-info",
			},
		},
	},
);
const Styles = {
	viewport:
		"fixed right-4 top-4 z-[100] flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[420px] flex-col gap-3 overflow-y-auto outline-none",
	icon: "mt-0.5 size-5 shrink-0",
	copy: "min-w-0 flex-1 text-foreground",
	title: "pr-2 text-sm font-semibold leading-relaxed",
	message:
		"mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground",
	close: "size-12 shrink-0 text-muted-foreground",
	action: "mt-3 min-h-12 text-xs",
	progress:
		"absolute inset-x-0 bottom-0 h-0.5 origin-left bg-current motion-reduce:hidden",
};
export { Styles, toastVariants };
