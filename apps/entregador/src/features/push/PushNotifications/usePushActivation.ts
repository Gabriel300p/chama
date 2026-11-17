import {
	usePushConfiguration,
	usePushDevice,
	usePushSubscription,
} from "@chama/data";
import {
	ContactServiceError,
	type Participant,
	type PushDevice,
	subscriptionSchema,
} from "@chama/domain";
import { HttpPushService } from "@chama/transport";
import { useCallback, useEffect, useRef, useState } from "react";
import {
	browserNeedsInstallation,
	browserSubscription,
	clearInvitation,
	initialInvitation,
	invitationToken,
	pushSupported,
	readDevice,
	registration,
	retainInvitation,
	saveDevice,
} from "./browser";

const service = new HttpPushService();
export function usePushActivation(pair: Participant) {
	const [invite, setInvite] = useState(initialInvitation);
	const [device, setDevice] = useState<PushDevice | null>(readDevice);
	const [pending, setPending] = useState(false);
	const [error, setError] = useState("");
	const [permission, setPermission] = useState(() =>
		"Notification" in window ? Notification.permission : "default",
	);
	const inFlight = useRef(false);
	const attemptedSession = useRef<string | null>(null);
	const previousPermission = useRef(permission);
	const configuration = usePushConfiguration(service);
	const status = usePushDevice(service, device?.token);
	const { mutateAsync: bind } = usePushSubscription(service);
	const needsInstall = browserNeedsInstallation();
	const supported = pushSupported();
	const settings = configuration.data;
	const expired =
		!!device &&
		(device.expiresAt <= Date.now() ||
			device.sessionId !== settings?.sessionId ||
			(status.error instanceof ContactServiceError &&
				status.error.code === "session_expired"));
	const active =
		!!device &&
		!expired &&
		!invite &&
		status.data?.subscribed === true &&
		permission === "granted";
	useEffect(() => {
		retainInvitation(invite);
	}, [invite]);
	useEffect(() => {
		const refresh = () => {
			setDevice((previous) => readDevice() ?? previous);
			setPermission(
				"Notification" in window ? Notification.permission : "default",
			);
		};
		const visible = () => {
			if (!document.hidden) refresh();
		};
		window.addEventListener("storage", refresh);
		window.addEventListener("focus", refresh);
		document.addEventListener("visibilitychange", visible);
		return () => {
			window.removeEventListener("storage", refresh);
			window.removeEventListener("focus", refresh);
			document.removeEventListener("visibilitychange", visible);
		};
	}, []);
	useEffect(() => {
		if (supported && settings?.enabled) void registration().catch(() => {});
	}, [supported, settings?.enabled]);
	const activate = useCallback(async () => {
		if (
			inFlight.current ||
			!settings?.publicKey ||
			!settings.enabled ||
			needsInstall ||
			!supported
		)
			return;
		inFlight.current = true;
		attemptedSession.current = settings.sessionId;
		setPending(true);
		setError("");
		try {
			// Keep the native permission call in the user's tap, before the first await.
			const permissionRequest =
				Notification.permission === "granted"
					? Promise.resolve("granted" as const)
					: Notification.requestPermission();
			const subscription = await browserSubscription(
				settings.publicKey,
				permissionRequest,
			);
			const token = invitationToken(invite);
			let current = device;
			if (token) {
				current = await service.redeem(token);
			} else if (!current || expired || current.courierId !== pair.courierId) {
				const latest = await service.configuration();
				const invitation = await service.invitation(pair.id, latest.sessionId);
				current = await service.redeem(invitation.token);
			}
			if (!current)
				throw new Error(
					"Não foi possível conectar os avisos. Tente novamente.",
				);
			setDevice(current);
			saveDevice(current);
			clearInvitation();
			setInvite("");
			await bind({
				token: current.token,
				subscription: subscriptionSchema.parse(subscription.toJSON()),
			});
		} catch (cause) {
			if (
				cause instanceof ContactServiceError &&
				cause.code === "session_expired"
			) {
				clearInvitation();
				setInvite("");
				setError(
					"O link expirou. Toque em permitir para conectar este aparelho.",
				);
			} else
				setError(
					cause instanceof DOMException
						? "O navegador não conseguiu ativar os avisos. Tente novamente pelo aplicativo instalado."
						: cause instanceof Error
							? cause.message
							: "Não foi possível ativar os avisos. Tente novamente.",
				);
		} finally {
			setPermission(Notification.permission);
			setPending(false);
			inFlight.current = false;
		}
	}, [
		settings,
		needsInstall,
		supported,
		invite,
		device,
		expired,
		pair.id,
		pair.courierId,
		bind,
	]);
	useEffect(() => {
		if (previousPermission.current !== permission) {
			previousPermission.current = permission;
			attemptedSession.current = null;
		}
		// A successful binding permits one recovery when it later expires or is lost.
		if (active) {
			attemptedSession.current = null;
			return;
		}
		if (
			!settings?.enabled ||
			permission !== "granted" ||
			!supported ||
			needsInstall ||
			pending ||
			(device && !expired && status.isPending) ||
			attemptedSession.current === settings.sessionId
		)
			return;
		attemptedSession.current = settings.sessionId;
		void activate();
	}, [
		settings,
		permission,
		supported,
		needsInstall,
		active,
		pending,
		device,
		expired,
		status.isPending,
		activate,
	]);
	return {
		invite,
		pending,
		error,
		permission,
		configuration,
		needsInstall,
		supported,
		active,
		activate,
	};
}
