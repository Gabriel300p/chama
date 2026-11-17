import type { VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "../../cn";
import { buttonVariants } from "./variants";

type ButtonProps = ComponentProps<"button"> &
	VariantProps<typeof buttonVariants> & { asChild?: boolean };
function Button({
	className,
	variant,
	size,
	asChild = false,
	...props
}: ButtonProps) {
	const Comp = asChild ? Slot.Root : "button";
	return (
		<Comp
			data-slot="button"
			data-variant={variant ?? "default"}
			data-size={size ?? "default"}
			className={cn(buttonVariants({ variant, size, className }))}
			{...props}
		/>
	);
}
export { Button };
