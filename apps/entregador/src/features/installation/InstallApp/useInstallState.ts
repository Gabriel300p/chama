import { useSyncExternalStore } from "react";
import { pwaInstaller } from "./installer";

export function useInstallState() {
	return useSyncExternalStore(
		pwaInstaller.subscribe,
		pwaInstaller.getSnapshot,
		pwaInstaller.getServerSnapshot,
	);
}
