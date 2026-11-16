import { cva } from "class-variance-authority";

const contactCard = cva(
	"block min-h-12 w-full text-left transition-colors hover:bg-secondary/50",
	{
		variants: {
			density: { comfortable: "space-y-3 p-5", compact: "space-y-2 p-4" },
		},
		defaultVariants: { density: "comfortable" },
	},
);
export { contactCard };
