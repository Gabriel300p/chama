import { useSyncExternalStore } from "react";
import { AnimatedThemeToggle } from "../../shared/components/ThemeToggle/AnimatedThemeToggle";
import {
	getTheme,
	setTheme,
	subscribeTheme,
} from "../../shared/components/theme";

function ThemeSwitch() {
	const theme = useSyncExternalStore(subscribeTheme, getTheme);
	return (
		<AnimatedThemeToggle
			isDark={theme === "dark"}
			onToggle={() => setTheme(theme === "dark" ? "light" : "dark")}
		/>
	);
}
export { ThemeSwitch };
