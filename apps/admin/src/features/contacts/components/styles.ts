import { cva } from "class-variance-authority";

const contactTable = cva(
	"px-5 pb-5 sm:px-6 [&_[data-slot=crud-mobile-card]_button]:min-h-12 [&_[data-slot=crud-mobile-card]_button]:min-w-12",
	{
		variants: {
			density: {
				comfortable:
					"[&_[data-slot=table-cell]]:py-4 [&_[data-slot=crud-mobile-card]>div]:p-5",
				compact:
					"[&_[data-slot=table-cell]]:py-2 [&_[data-slot=crud-mobile-card]>div]:p-4",
			},
		},
		defaultVariants: { density: "comfortable" },
	},
);
export { contactTable };
