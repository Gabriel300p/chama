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
const mobileOverlay =
	"fixed inset-0 z-40 bg-black/65 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 duration-[260ms] lg:hidden";
const mobileContent =
	"fixed inset-y-0 left-0 z-50 flex w-[min(280px,85vw)] flex-col rounded-r-3xl bg-admin-shell p-5 text-foreground shadow-admin-shell data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left duration-[320ms] ease-[cubic-bezier(.22,1,.36,1)] lg:hidden";
export { sidebar, navLink, account, mobileOverlay, mobileContent };
