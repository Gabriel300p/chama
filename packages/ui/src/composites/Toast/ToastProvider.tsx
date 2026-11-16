import { Toast } from "radix-ui";
import { useCallback, useMemo, useState } from "react";
import { ToastContext } from "./context";
import { ToastViewport } from "./ToastViewport";
import {
	TOAST_CONFIG,
	type ToastContextValue,
	type ToastData,
	type ToastOptions,
	type ToastProviderProps,
} from "./types";

function ToastProvider({
	children,
	maxToasts = TOAST_CONFIG.maxToasts,
	defaultDuration,
}: ToastProviderProps) {
	const [toasts, setToasts] = useState<ToastData[]>([]);
	const removeToast = useCallback(
		(id: string) =>
			setToasts((current) => current.filter((toast) => toast.id !== id)),
		[],
	);
	const clearToasts = useCallback(() => setToasts([]), []);
	const showToast = useCallback(
		(options: ToastOptions) => {
			const id = crypto.randomUUID();
			const toast = {
				...options,
				id,
				duration:
					options.duration ??
					defaultDuration ??
					TOAST_CONFIG.duration[options.type],
			};
			setToasts((current) =>
				[...current, toast].slice(-Math.max(1, maxToasts)),
			);
			return id;
		},
		[defaultDuration, maxToasts],
	);
	const value = useMemo<ToastContextValue>(
		() => ({
			showToast,
			removeToast,
			clearToasts,
			success: (title, message) =>
				showToast({ type: "success", title, message }),
			error: (title, message) => showToast({ type: "error", title, message }),
			warning: (title, message) =>
				showToast({ type: "warning", title, message }),
			info: (title, message) => showToast({ type: "info", title, message }),
		}),
		[showToast, removeToast, clearToasts],
	);
	return (
		<ToastContext.Provider value={value}>
			<Toast.Provider label="Notificação" swipeDirection="right">
				{children}
				<ToastViewport toasts={toasts} onClose={removeToast} />
			</Toast.Provider>
		</ToastContext.Provider>
	);
}
export { ToastProvider };
