import {
	usePushConfiguration,
	usePushDevice,
	usePushSubscription,
} from "@chama/data";
import {
	ContactServiceError,
	type PushDevice,
	subscriptionSchema,
} from "@chama/domain";
import { HttpPushService } from "@chama/transport";
import { useEffect, useState } from "react";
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
export function usePushActivation() {
	const [invite, setInvite] = useState(initialInvitation);
	const [device, setDevice] = useState<PushDevice | null>(readDevice);
	const [pending, setPending] = useState(false);
	const [message, setMessage] = useState("");
	const [permission, setPermission] = useState(() =>
		"Notification" in window ? Notification.permission : "default",
	);
	const configuration = usePushConfiguration(service);
	const status = usePushDevice(service, device?.token);
	const binding = usePushSubscription(service);
	const needsInstall = browserNeedsInstallation();
	const supported = pushSupported();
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
		window.addEventListener("storage", refresh);
		window.addEventListener("focus", refresh);
		return () => {
			window.removeEventListener("storage", refresh);
			window.removeEventListener("focus", refresh);
		};
	}, []);
	useEffect(() => {
		if (supported && configuration.data?.enabled)
			void registration().catch(() => {});
	}, [supported, configuration.data?.enabled]);
	async function activate() {
		if (pending || !configuration.data?.publicKey || needsInstall || !supported)
			return;
		const token = invitationToken(invite);
		if (!device && !/^[a-f0-9]{48}$/.test(token)) {
			setMessage("Abra um convite pelo QR Code ou cole o link abaixo.");
			return;
		}
		// Invoke synchronously from the tap, before any network await (required on iOS).
		setPending(true);
		setMessage("");
		try {
			const permissionRequest = Notification.requestPermission();
			const subscription = await browserSubscription(
				configuration.data.publicKey,
				permissionRequest,
			);
			let current = device;
			if (token) {
				current = await service.redeem(token);
				setDevice(current);
				saveDevice(current);
				clearInvitation();
				setInvite("");
			}
			if (!current)
				throw new Error(
					"Gere um convite pelo QR Code do Entregador para conectar este aparelho.",
				);
			await binding.mutateAsync({
				token: current.token,
				subscription: subscriptionSchema.parse(subscription.toJSON()),
			});
			setPermission(Notification.permission);
			setMessage(
				"Notificações ativadas. Você receberá novas solicitações e um lembrete de espera.",
			);
		} catch (error) {
			setMessage(
				error instanceof ContactServiceError && error.code === "session_expired"
					? "O convite ou vínculo expirou. Gere outro pelo botão QR Code do Entregador."
					: error instanceof DOMException
						? "O navegador não conseguiu ativar o push. Tente pelo Chrome no Android ou pelo app instalado no iPhone."
						: error instanceof Error
							? error.message
							: "Não foi possível ativar. Tente novamente.",
			);
		} finally {
			setPermission(Notification.permission);
			setPending(false);
		}
	}
	async function deactivate() {
		if (!device || pending) return;
		setPending(true);
		setMessage("");
		try {
			await binding.mutateAsync({ token: device.token });
			const worker = await navigator.serviceWorker.getRegistration(
				import.meta.env.BASE_URL,
			);
			await (await worker?.pushManager.getSubscription())?.unsubscribe();
			setMessage("Avisos desativados neste aparelho.");
		} catch (error) {
			setMessage(
				error instanceof ContactServiceError && error.code === "session_expired"
					? "O vínculo expirou. Gere outro pelo botão QR Code do Entregador."
					: error instanceof Error
						? error.message
						: "Não foi possível desativar. Tente novamente.",
			);
		} finally {
			setPending(false);
		}
	}
	const expired =
		!!device &&
		(device.expiresAt <= Date.now() ||
			(status.error instanceof ContactServiceError &&
				status.error.code === "session_expired") ||
			(configuration.data &&
				device.sessionId !== configuration.data.sessionId));
	return {
		invite,
		setInvite,
		device,
		pending,
		message,
		permission,
		configuration,
		status,
		needsInstall,
		supported,
		expired,
		active:
			!invite &&
			!expired &&
			status.data?.subscribed &&
			permission === "granted",
		activate,
		deactivate,
	};
}
