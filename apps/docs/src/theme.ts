const THEME_KEY = "chama-docs-theme";
const THEME_EVENT = "chama-docs-theme-change";
type Theme = "light" | "dark";
function getTheme(): Theme {
	return document.documentElement.dataset.docsTheme === "dark"
		? "dark"
		: "light";
}
let transitionTimer: ReturnType<typeof setTimeout> | undefined;
function applyTheme(theme: Theme) {
	if (getTheme() === theme) return;
	const root = document.documentElement;
	if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
		clearTimeout(transitionTimer);
		root.classList.add("docs-theme-changing");
		// Commit the old colors before changing the theme, including on rapid toggles.
		getComputedStyle(document.body).backgroundColor;
		transitionTimer = setTimeout(
			() => root.classList.remove("docs-theme-changing"),
			750,
		);
	}
	document.documentElement.dataset.docsTheme = theme;
	document.documentElement.dataset.chamaTheme = theme;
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
