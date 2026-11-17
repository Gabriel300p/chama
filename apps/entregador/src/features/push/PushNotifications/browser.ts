import { type PushDevice, pushDeviceSchema } from "@chama/domain";

const DEVICE_KEY = "chama-push-device-v1";
const INVITE_KEY = "chama-push-invitation-v1";
export function readDevice(): PushDevice | null {
	try {
		const result = pushDeviceSchema.safeParse(
			JSON.parse(localStorage.getItem(DEVICE_KEY) || "null"),
		);
		return result.success ? result.data : null;
	} catch {
		return null;
	}
}
export function saveDevice(device: PushDevice | null) {
	try {
		if (device) localStorage.setItem(DEVICE_KEY, JSON.stringify(device));
		else localStorage.removeItem(DEVICE_KEY);
	} catch {
		/* The current tab still retains the device when storage is unavailable. */
	}
}
export function initialInvitation() {
	const token = new URLSearchParams(location.hash.slice(1)).get("convite");
	if (token && /^[a-f0-9]{48}$/.test(token)) return token;
	try {
		return sessionStorage.getItem(INVITE_KEY) || "";
	} catch {
		return "";
	}
}
export function retainInvitation(value: string) {
	const token = invitationToken(value);
	if (!/^[a-f0-9]{48}$/.test(token)) return;
	try {
		sessionStorage.setItem(INVITE_KEY, token);
	} catch {
		/* Current-tab state retains the invitation. */
	}
	if (new URLSearchParams(location.hash.slice(1)).has("convite"))
		history.replaceState(
			history.state,
			"",
			location.pathname + location.search,
		);
}
export function clearInvitation() {
	try {
		sessionStorage.removeItem(INVITE_KEY);
	} catch {
		/* optional storage */
	}
}
export function invitationToken(value: string) {
	try {
		return (
			new URLSearchParams(new URL(value).hash.slice(1)).get("convite") ||
			value.trim()
		);
	} catch {
		return value.trim();
	}
}
export function browserNeedsInstallation() {
	const appleMobile =
		/iPhone|iPad|iPod/.test(navigator.userAgent) ||
		(navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
	const standalone =
		window.matchMedia("(display-mode: standalone)").matches ||
		(navigator as Navigator & { standalone?: boolean }).standalone;
	return appleMobile && !standalone;
}
export function pushSupported() {
	return (
		isSecureContext &&
		"serviceWorker" in navigator &&
		"PushManager" in window &&
		"Notification" in window
	);
}
export async function registration() {
	const worker = await navigator.serviceWorker.register(
		`${import.meta.env.BASE_URL}sw.js`,
		{ scope: import.meta.env.BASE_URL, updateViaCache: "none" },
	);
	if (worker.active) return worker;
	return timed(
		navigator.serviceWorker.ready,
		10000,
		"O app ainda está sendo preparado. Tente novamente.",
	);
}
function applicationKey(key: string): Uint8Array<ArrayBuffer> {
	const raw = atob(
		key.replace(/-/g, "+").replace(/_/g, "/") +
			"=".repeat((4 - (key.length % 4)) % 4),
	);
	return Uint8Array.from(raw, (character) => character.charCodeAt(0));
}
export async function browserSubscription(
	publicKey: string,
	permission: Promise<NotificationPermission>,
) {
	if ((await permission) !== "granted")
		throw new Error(
			"Os avisos não foram permitidos. Você pode continuar usando o app e ativá-los depois nos ajustes do navegador.",
		);
	const worker = await registration();
	let subscription = await worker.pushManager.getSubscription();
	const key = applicationKey(publicKey);
	if (
		subscription?.options.applicationServerKey &&
		!equalKey(new Uint8Array(subscription.options.applicationServerKey), key)
	) {
		await subscription.unsubscribe();
		subscription = null;
	}
	return (
		subscription ??
		timed(
			worker.pushManager.subscribe({
				userVisibleOnly: true,
				applicationServerKey: key,
			}),
			15000,
			"A ativação demorou mais que o esperado. Confira sua conexão e tente novamente.",
		)
	);
}
function equalKey(a: Uint8Array, b: Uint8Array) {
	return a.length === b.length && a.every((value, index) => value === b[index]);
}

async function timed<T>(
	promise: Promise<T>,
	ms: number,
	message: string,
): Promise<T> {
	let timer: ReturnType<typeof setTimeout> | undefined;
	try {
		return await Promise.race([
			promise,
			new Promise<never>((_, reject) => {
				timer = setTimeout(() => reject(new Error(message)), ms);
			}),
		]);
	} finally {
		clearTimeout(timer);
	}
}
