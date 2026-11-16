import { cva } from "class-variance-authority";

const sidebar = cva(
	"hidden h-dvh shrink-0 flex-col bg-card px-4 py-7 transition-[width] duration-200 motion-reduce:transition-none lg:flex",
	{ variants: { collapsed: { true: "w-24", false: "w-60" } } },
);
const navLink = cva(
	"flex min-h-12 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors",
	{
		variants: {
			active: {
				true: "bg-primary/15 text-foreground",
				false: "text-muted-foreground hover:bg-secondary hover:text-foreground",
			},
			collapsed: { true: "justify-center px-0", false: "" },
		},
	},
);
export { sidebar, navLink };
