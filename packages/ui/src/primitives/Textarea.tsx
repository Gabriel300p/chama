import type { ComponentProps } from "react";
import { cn } from "../cn";
import { inputVariants } from "./Input/variants";

function Textarea({
	className,
	variant = "filled",
	...props
}: ComponentProps<"textarea"> & { variant?: "filled" | "request" }) {
	return (
		<textarea
			className={cn(
				'ui-textarea themed:bg-(--chama-ui-surface) themed:text-(--foreground) themed:border themed:border-solid themed:border-(--chama-ui-border-control) themed:rounded-lg themed:min-h-12 themed:focus:border-(--chama-ui-focus) themed:focus:outline-2 themed:focus:outline-solid themed:focus:outline-(--chama-ui-focus) themed:focus:outline-offset-3 themed:focus:shadow-none themed:[&[aria-invalid="true"]]:border-(--chama-ui-error)',
				cn(inputVariants({ variant }), "min-h-32 resize-y", className),
			)}
			{...props}
		/>
	);
}
export { Textarea };
