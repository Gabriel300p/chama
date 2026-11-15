const THEME_KEY = "chama-docs-theme";
const THEME_EVENT = "chama-docs-theme-change";
type Theme = "light" | "dark";
function getTheme(): Theme {
	return document.documentElement.dataset.docsTheme === "dark"
		? "dark"
		: "light";
}
function applyTheme(theme: Theme) {
	document.documentElement.dataset.docsTheme = theme;
	window.dispatchEvent(new Event(THEME_EVENT));
}
function setTheme(theme: Theme) {
	applyTheme(theme);
	try {
		localStorage.setItem(THEME_KEY, theme);
	} catch {
		/* The switch still works when storage is unavailable. */
	}
}
function subscribeTheme(callback: () => void) {
	const onStorage = (event: StorageEvent) => {
		if (event.key === THEME_KEY || event.key === null)
			applyTheme(event.newValue === "dark" ? "dark" : "light");
	};
	window.addEventListener(THEME_EVENT, callback);
	window.addEventListener("storage", onStorage);
	return () => {
		window.removeEventListener(THEME_EVENT, callback);
		window.removeEventListener("storage", onStorage);
	};
}
export { getTheme, setTheme, subscribeTheme };
