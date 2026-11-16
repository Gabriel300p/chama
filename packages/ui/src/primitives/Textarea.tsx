import type { ComponentProps } from "react";
import { cn } from "../cn";
import { inputVariants } from "./Input/styles";

function Textarea({
	className,
	variant = "filled",
	...props
}: ComponentProps<"textarea"> & { variant?: "filled" | "request" }) {
	return (
		<textarea
			className={cn(inputVariants({ variant }), "min-h-32 resize-y", className)}
			{...props}
		/>
	);
}
export { Textarea };
