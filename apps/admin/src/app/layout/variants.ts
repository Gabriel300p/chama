import { cva } from "class-variance-authority";

const sidebar = cva(
	"hidden h-dvh shrink-0 flex-col bg-admin-shell px-3 pb-4 shadow-admin-shell transition-[width] duration-[320ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none lg:flex",
	{ variants: { collapsed: { true: "w-[72px]", false: "w-52" } } },
);
const navLink = cva(
	"flex min-h-12 items-center gap-3 rounded-2xl px-3 text-sm font-medium transition-[background-color,color,box-shadow] duration-[260ms] motion-reduce:transition-none",
	{
		variants: {
			active: {
				true: "bg-admin-selection text-admin-cream shadow-admin-nav",
				false:
					"text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
			},
			collapsed: { true: "justify-center px-0", false: "" },
		},
	},
);
const account = cva(
	"mt-auto flex items-center gap-3 rounded-2xl bg-secondary/40",
	{
		variants: {
			collapsed: {
				true: "min-h-12 justify-center",
				false: "p-3",
			},
		},
	},
);

export { sidebar, navLink, account };
