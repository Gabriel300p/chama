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
			className={
				'relative w-full min-w-0 [&[data-left-icon="true"]_.ui-input]:pl-11 [&[data-right-icon="true"]_.ui-input]:pr-12 input-wrap'
			}
			data-left-icon={Boolean(leftIcon)}
			data-right-icon={Boolean(rightIcon)}
		>
			{leftIcon && (
				<span
					className={
						"absolute left-3.5 top-[50%] transform-[translateY(-50%)] text-(--muted-foreground) pointer-events-none input-leading"
					}
					aria-hidden="true"
				>
					{leftIcon}
				</span>
			)}
			<input
				ref={ref}
				className={cn(
					'w-full min-h-12 py-3 px-4 border border-solid border-[#c7cdd5] rounded-[10px] bg-white text-(--foreground) transition-[border-color,box-shadow] duration-150 ease-[ease] text-size-base focus:border-[#9b402f] focus:shadow-[0_0_0_3px_#f16b5026] focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed [&:-webkit-autofill]:shadow-[0_0_0_100px_var(--input-autofill,_#fff)_inset] ui-input themed:bg-(--chama-ui-surface) themed:text-(--foreground) themed:border themed:border-solid themed:border-(--chama-ui-border-control) themed:rounded-lg themed:min-h-12 themed:focus:border-(--chama-ui-focus) themed:focus:outline-2 themed:focus:outline-solid themed:focus:outline-(--chama-ui-focus) themed:focus:outline-offset-3 themed:focus:shadow-none themed:[&::placeholder]:text-(--muted-foreground) themed:[&::placeholder]:opacity-100 themed:disabled:opacity-100 themed:disabled:text-(--chama-ui-disabled-text) themed:disabled:bg-(--chama-ui-disabled-background) themed:[&:-webkit-autofill]:shadow-[0_0_0_100px_var(--card)_inset] themed:[&[aria-invalid="true"]]:border-(--chama-ui-error)',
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
					className={
						"absolute right-0 top-0 w-11 h-full grid place-items-center input-trailing themed:text-(--foreground)"
					}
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
