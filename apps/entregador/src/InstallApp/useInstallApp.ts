import { useEffect, useState } from "react";

interface InstallPromptEvent extends Event {
	prompt(): Promise<void>;
	userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}
const installed = () =>
	window.matchMedia("(display-mode: standalone)").matches ||
	(navigator as Navigator & { standalone?: boolean }).standalone === true;

function useInstallApp() {
	const [standalone, setStandalone] = useState(installed);
	const [prompt, setPrompt] = useState<InstallPromptEvent | null>(null);
	const [pending, setPending] = useState(false);
	useEffect(() => {
		const query = window.matchMedia("(display-mode: standalone)");
		const changed = () => setStandalone(installed());
		const onInstalled = () => {
			setStandalone(true);
			setPrompt(null);
		};
		const beforeInstall = (event: Event) => {
			if ("prompt" in event && typeof event.prompt === "function") {
				event.preventDefault();
				setPrompt(event as InstallPromptEvent);
			}
		};
		query.addEventListener("change", changed);
		window.addEventListener("appinstalled", onInstalled);
		window.addEventListener("beforeinstallprompt", beforeInstall);
		return () => {
			query.removeEventListener("change", changed);
			window.removeEventListener("appinstalled", onInstalled);
			window.removeEventListener("beforeinstallprompt", beforeInstall);
		};
	}, []);
	const install = async () => {
		if (!prompt || pending) return false;
		setPending(true);
		try {
			await prompt.prompt();
			await prompt.userChoice;
			return true;
		} catch {
			return false;
		} finally {
			setPrompt(null);
			setPending(false);
		}
	};
	return { standalone, pending, install };
}
export { useInstallApp };
