import { useEffect, useState, useSyncExternalStore } from "react";
import { getTheme, subscribeTheme } from "./theme";
import { TokenRoles, tokenVariable } from "./theme-tokens";

/** Read the effective CSS theme, including the Central's scoped overrides. */
export function useThemeTokens() {
	const theme = useSyncExternalStore(
		subscribeTheme,
		getTheme,
		() => "light" as const,
	);
	const [values, setValues] = useState<Record<string, string>>({});
	useEffect(() => {
		const root = document.querySelector(`[data-chama-theme="${theme}"]`);
		if (!root) return;
		const computed = getComputedStyle(root);
		setValues(
			Object.fromEntries(
				TokenRoles.map((role) => [
					role,
					computed.getPropertyValue(tokenVariable(role)).trim(),
				]),
			),
		);
	}, [theme]);
	return { theme, values };
}
