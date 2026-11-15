import { Button } from "@chama/ui";
import { Moon } from "@phosphor-icons/react";
import { useSyncExternalStore } from "react";
import { getTheme, setTheme, subscribeTheme } from "../theme";

function ThemeSwitch() {
	const theme = useSyncExternalStore(subscribeTheme, getTheme);
	return (
		<Button
			type="button"
			className="docs-theme-switch"
			variant="outline"
			role="switch"
			aria-checked={theme === "dark"}
			aria-label="Tema escuro"
			onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
		>
			<Moon aria-hidden="true" />
			<span>Tema escuro</span>
			<span className="docs-switch-track" aria-hidden="true">
				<span />
			</span>
		</Button>
	);
}
export { ThemeSwitch };
