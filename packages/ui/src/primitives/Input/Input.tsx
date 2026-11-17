/** B-Boss Input composition, adapted to the approved light tokens. */
import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "../../cn";
import { inputVariants } from "./variants";

interface InputProps
	extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
	variant?: "default" | "form" | "search" | "login" | "filled" | "request";
	size?: "sm" | "md" | "lg" | "login";
	leftIcon?: ReactNode;
	rightIcon?: ReactNode;
	rightIconAriaLabel?: string;
	onRightIconClick?: () => void;
}
const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
	{
		className,
		variant = "default",
		size = "md",
		leftIcon,
		rightIcon,
		rightIconAriaLabel,
		onRightIconClick,
		...props
	},
	ref,
) {
	return (
		<div
			className="input-wrap"
			data-left-icon={Boolean(leftIcon)}
			data-right-icon={Boolean(rightIcon)}
		>
			{leftIcon && (
				<span className="input-leading" aria-hidden="true">
					{leftIcon}
				</span>
			)}
			<input
				ref={ref}
				className={cn(
					"ui-input",
					inputVariants({ variant }),
					variant === "request" && leftIcon && "pl-11",
					className,
				)}
				data-variant={variant}
				data-size={size}
				{...props}
			/>
			{rightIcon && (
				<button
					type="button"
					className="input-trailing"
					aria-label={rightIconAriaLabel}
					onClick={onRightIconClick}
				>
					{rightIcon}
				</button>
			)}
		</div>
	);
});
export { Input };
export type { InputProps };
