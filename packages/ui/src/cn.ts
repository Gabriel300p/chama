import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge, validators } from "tailwind-merge";

const merge = extendTailwindMerge<"font-size-only">({
	extend: {
		theme: {
			text: [
				"2xs",
				"caption",
				"label",
				"body",
				"title",
				"heading",
				"case-title",
				"case-title-mobile",
				"case-tagline",
				"app-title",
				"case-section",
			],
			"font-weight": ["brand-heading", "brand-lead"],
		},
		conflictingClassGroups: {
			"font-size-only": ["font-size"],
			"font-size": ["font-size-only"],
		},
		classGroups: {
			"font-size-only": [
				{
					"text-size": [
						"base",
						"2xs",
						"caption",
						"label",
						"body",
						"title",
						"heading",
						validators.isTshirtSize,
						validators.isArbitraryLength,
					],
				},
			],
		},
	},
});
function cn(...inputs: ClassValue[]) {
	return merge(clsx(inputs));
}
export { cn };
