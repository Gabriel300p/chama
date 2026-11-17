import type { ComponentProps } from "react";
import { cn } from "../cn";
import { inputVariants } from "./Input/variants";

function Select({ className, ...props }: ComponentProps<"select">) {
	return (
		<select
			className={cn(
				'ui-select themed:bg-(--chama-ui-surface) themed:text-(--foreground) themed:border themed:border-solid themed:border-(--chama-ui-border-control) themed:rounded-lg themed:min-h-12 themed:focus:border-(--chama-ui-focus) themed:focus:outline-2 themed:focus:outline-solid themed:focus:outline-(--chama-ui-focus) themed:focus:outline-offset-3 themed:focus:shadow-none themed:[&[aria-invalid="true"]]:border-(--chama-ui-error)',
				cn(inputVariants({ variant: "filled" }), "pr-8", className),
			)}
			{...props}
		/>
	);
}
export { Select };
