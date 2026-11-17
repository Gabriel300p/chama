import { Button } from "@chama/ui/button";
import { cn } from "@chama/ui/utils";
import { SolarSwitch } from "./SolarSwitch";

interface AnimatedThemeToggleProps {
	className?: string;
	isDark: boolean;
	onToggle: () => void;
}
function AnimatedThemeToggle({
	className,
	isDark,
	onToggle,
}: AnimatedThemeToggleProps) {
	return (
		<Button
			type="button"
			onClick={onToggle}
			className={cn(
				"docs-theme-toggle min-h-12 min-w-12 shrink-0 p-0 [&_svg]:block",
				className,
			)}
			variant="outline"
			size="icon"
			role="switch"
			aria-checked={isDark}
			aria-label="Tema escuro"
			title={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
		>
			<SolarSwitch isDark={isDark} />
		</Button>
	);
}

export { AnimatedThemeToggle };

export type { AnimatedThemeToggleProps };
