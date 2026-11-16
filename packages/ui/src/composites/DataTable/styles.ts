import { cva } from "class-variance-authority";

const tableContainer = cva("hidden md:block", {
	variants: { density: { comfortable: "[&_td]:py-4", compact: "[&_td]:py-2" } },
	defaultVariants: { density: "comfortable" },
});
export { tableContainer };
