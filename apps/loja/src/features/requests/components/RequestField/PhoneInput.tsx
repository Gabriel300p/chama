import { Input } from "@chama/ui/primitives";
import { type ComponentProps, forwardRef } from "react";
import { maskPhone, phoneCaret } from "./phone-mask";

const PhoneInput = forwardRef<HTMLInputElement, ComponentProps<typeof Input>>(
	function PhoneInput({ value, onChange, onKeyDown, ...props }, ref) {
		return (
			<Input
				{...props}
				ref={ref}
				value={maskPhone(String(value ?? ""))}
				onChange={(event) => {
					const input = event.currentTarget;
					const digitsBeforeCaret = input.value
						.slice(0, input.selectionStart ?? input.value.length)
						.replace(/\D/g, "").length;
					const formatted = maskPhone(input.value);
					input.value = formatted;
					onChange?.(event);
					queueMicrotask(() => {
						if (document.activeElement !== input || input.value !== formatted)
							return;
						const caret = phoneCaret(formatted, digitsBeforeCaret);
						input.setSelectionRange(caret, caret);
					});
				}}
				onKeyDown={(event) => {
					onKeyDown?.(event);
					if (
						event.defaultPrevented ||
						event.altKey ||
						event.ctrlKey ||
						event.metaKey
					)
						return;
					const input = event.currentTarget;
					const caret = input.selectionStart;
					if (caret === null || caret !== input.selectionEnd) return;
					// Include mask separators in native deletion so the cursor never gets stuck.
					if (event.key === "Backspace") {
						let start = caret;
						while (start > 0 && /\D/.test(input.value[start - 1])) start--;
						if (start !== caret)
							input.setSelectionRange(Math.max(0, start - 1), caret);
					} else if (event.key === "Delete") {
						let end = caret;
						while (end < input.value.length && /\D/.test(input.value[end]))
							end++;
						if (end !== caret) input.setSelectionRange(caret, end + 1);
					}
				}}
			/>
		);
	},
);

export { PhoneInput };
