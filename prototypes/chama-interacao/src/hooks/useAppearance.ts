import { useEffect, useState } from "react";
import type { Role } from "../domain/contracts";

type Appearance = "system" | "light" | "dark";
function readPreference(key: string) {
	try {
		return localStorage.getItem(key);
	} catch {
		return null;
	}
}
function writePreference(key: string, value: string) {
	try {
		localStorage.setItem(key, value);
	} catch {
		/* A prévia continua mesmo sem armazenamento local. */
	}
}
function useAppearance(role: Role | "controls") {
	const key = `chama:prototype:${role}:appearance`;
	const [appearance, setAppearance] = useState<Appearance>(() => {
		const saved = readPreference(key);
		return saved === "dark" || saved === "light" ? saved : "system";
	});
	// Conecta React ao tema do dispositivo e ao DOM; não sincroniza estado derivado.
	useEffect(() => {
		const media = matchMedia("(prefers-color-scheme: dark)");
		const apply = () =>
			document.documentElement.classList.toggle(
				"dark",
				appearance === "dark" || (appearance === "system" && media.matches),
			);
		apply();
		media.addEventListener("change", apply);
		return () => media.removeEventListener("change", apply);
	}, [appearance]);
	const choose = (value: Appearance) => {
		writePreference(key, value);
		setAppearance(value);
	};
	return { appearance, choose };
}
export { readPreference, useAppearance, writePreference };
export type { Appearance };
