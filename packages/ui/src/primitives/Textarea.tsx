import type { ComponentProps } from "react";
import { cn } from "../cn";
import { inputVariants } from "./Input/styles";

function Textarea({ className, ...props }: ComponentProps<"textarea">) {
	return (
		<textarea
			className={cn(
				inputVariants({ variant: "filled" }),
				"min-h-32 resize-y",
				className,
			)}
			{...props}
		/>
	);
}
export { Textarea };
