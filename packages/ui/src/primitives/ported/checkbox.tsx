import { CheckIcon, MinusIcon } from "@phosphor-icons/react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "../../cn";

type CheckboxVariant = "default" | "subtle";

const Checkbox = React.forwardRef<
	React.ElementRef<typeof CheckboxPrimitive.Root>,
	React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> & {
		hapticFeedback?: boolean;
		variant?: CheckboxVariant;
	}
>(
	(
		{
			className,
			checked,
			hapticFeedback: _hapticFeedback = false,
			onCheckedChange,
			variant = "default",
			...props
		},
		ref,
	) => {
		const handleCheckedChange = (checked: boolean | "indeterminate") => {
			onCheckedChange?.(checked);
		};

		return (
			<CheckboxPrimitive.Root
				ref={ref}
				checked={checked}
				onCheckedChange={handleCheckedChange}
				className={cn(
					variant === "default" &&
						"peer size-5 shrink-0 cursor-pointer rounded-sm border-2 border-border/30 bg-secondary/80 transition-all duration-200 hover:border-primary hover:bg-secondary/50 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:scale-105 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-foreground data-[state=indeterminate]:scale-105 data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-foreground",
					variant === "subtle" &&
						"focus-visible:ring-ring data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground peer h-5 w-5 shrink-0 rounded-[6px] border border-border/20 bg-card/5 shadow focus-visible:ring-1 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
					className,
				)}
				{...props}
			>
				<CheckboxPrimitive.Indicator
					className={cn(
						"flex items-center justify-center text-current",
						variant === "default" && "animate-in zoom-in-50 duration-200",
					)}
				>
					{checked === "indeterminate" ? (
						<MinusIcon
							className={
								variant === "subtle" ? "size-3.5 text-foreground" : "h-4 w-4"
							}
							weight="bold"
						/>
					) : (
						<CheckIcon
							className={
								variant === "subtle" ? "size-3.5 text-foreground" : "h-4 w-4"
							}
							weight="bold"
						/>
					)}
				</CheckboxPrimitive.Indicator>
			</CheckboxPrimitive.Root>
		);
	},
);
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

export { Checkbox };
export type { CheckboxVariant };
