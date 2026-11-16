import type { ComponentProps } from "react";
import { cn } from "../cn";
import { inputVariants } from "./Input/styles";

function Select({ className, ...props }: ComponentProps<"select">) {
	return (
		<select
			className={cn(inputVariants({ variant: "filled" }), "pr-8", className)}
			{...props}
		/>
	);
}
export { Select };
