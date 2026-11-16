import { cva } from "class-variance-authority";

const Styles = {
	desktop: "hidden overflow-x-auto md:block",
	table: "w-full border-collapse",
	header:
		"border-b border-border/60 px-5 py-2 text-left text-xs font-medium text-muted-foreground first:pl-6",
	sort: "flex min-h-12 items-center gap-2 text-left hover:text-foreground",
	icon: "size-3.5 shrink-0",
	row: "border-b border-border/35 transition-colors last:border-0 hover:bg-secondary/60",
	cell: "px-5 py-4 text-sm first:pl-6",
	mobile: "divide-y divide-border/50 md:hidden",
};
export { Styles };

const tableCell = cva("px-5 text-sm first:pl-6", {
	variants: { density: { comfortable: "py-4", compact: "py-2" } },
	defaultVariants: { density: "comfortable" },
});
export { tableCell };
