import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { useCallback, useRef } from "react";
import { cn } from "../../cn";

import { Button } from "../../primitives/Button/Button";
import { Input } from "../../primitives/Input/Input";

export type TextFilterSize = "sm" | "md" | "lg";

export const DEFAULT_TEXT_FILTER_PLACEHOLDER = "Pesquisar...";

export interface TextFilterProps {
	id?: string;
	value?: string;
	onChange: (value: string) => void;
	placeholder?: string;
	icon?: ReactNode;
	className?: string;
	disabled?: boolean;
	"aria-label"?: string;
	clearLabel?: string;
	shortcutLabel?: string;
	size?: TextFilterSize;
}

const ICON_SIZES = {
	sm: "h-3 w-3",
	md: "h-4 w-4",
	lg: "h-4 w-4",
} as const;

const CLEAR_BUTTON_SIZES = {
	sm: "h-5 w-5",
	md: "h-6 w-6",
	lg: "h-6 w-6",
} as const;

export function TextFilter({
	id,
	value = "",
	onChange,
	placeholder = DEFAULT_TEXT_FILTER_PLACEHOLDER,
	icon = <MagnifyingGlassIcon className="h-4 w-4" />,
	className,
	disabled = false,
	"aria-label": ariaLabel,
	clearLabel = "Limpar filtro",
	shortcutLabel,
	size = "md",
}: TextFilterProps) {
	const inputRef = useRef<HTMLInputElement>(null);
	const clearFilter = useCallback(() => {
		onChange("");
		inputRef.current?.focus();
	}, [onChange]);

	return (
		<div className={cn("relative", className)}>
			<Input
				id={id}
				ref={inputRef}
				value={value}
				onChange={(event) => onChange(event.target.value)}
				placeholder={placeholder}
				variant="search"
				size={size}
				className="pr-20 pl-8"
				disabled={disabled}
				aria-label={ariaLabel}
			/>
			<span
				className={cn(
					"text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2",
					ICON_SIZES[size],
				)}
				aria-hidden="true"
			>
				{icon}
			</span>

			{value ? (
				<Button
					variant="ghost"
					size="sm"
					className={cn(
						"hover:bg-accent/50 absolute top-1/2 right-1 -translate-y-1/2 p-0",
						CLEAR_BUTTON_SIZES[size],
					)}
					onClick={clearFilter}
					aria-label={clearLabel}
				>
					<XIcon className={ICON_SIZES[size]} />
				</Button>
			) : shortcutLabel ? (
				<kbd className="absolute top-1/2 right-3 hidden -translate-y-1/2 rounded bg-secondary px-1.5 py-0.5 text-xs text-muted-foreground md:inline">
					{shortcutLabel}
				</kbd>
			) : null}
		</div>
	);
}
