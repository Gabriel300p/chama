import { pwaInstaller } from "../features/installation/index";
/** Capture browser install events once, before React mounts; release on HMR. */
export function initializeApp() {
	return pwaInstaller.start();
}
