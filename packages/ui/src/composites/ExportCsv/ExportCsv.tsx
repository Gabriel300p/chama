import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { cn } from "../../cn";
import { Button } from "../../primitives/Button/Button";

function ExportCsv({
	onExport,
	disabled = false,
	variant = "secondary",
	className,
	compact = false,
	iconOnly = false,
}: {
	onExport: () => void;
	disabled?: boolean;
	variant?: "secondary" | "ghost" | "outline";
	className?: string;
	compact?: boolean;
	iconOnly?: boolean;
}) {
	return (
		<Button
			type="button"
			variant={variant}
			size={iconOnly ? "icon" : "default"}
			className={cn("min-h-12", iconOnly && "min-w-12", className)}
			aria-label={compact || iconOnly ? "Exportar CSV" : undefined}
			title={compact || iconOnly ? "Exportar CSV" : undefined}
			onClick={onExport}
			disabled={disabled}
		>
			<DownloadSimpleIcon aria-hidden="true" />
			<span
				className={
					iconOnly ? "sr-only" : compact ? "hidden sm:inline" : undefined
				}
			>
				Exportar CSV
			</span>
		</Button>
	);
}
export { ExportCsv };
