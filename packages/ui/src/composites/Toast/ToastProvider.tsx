import type { ReactNode } from "react";
import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import {
	TOAST_CONFIG,
	type ToastLabels,
	type ToastType,
	ToastViewport,
	type ToastData as UiToastData,
} from "./components";

export type { ToastAction, ToastData, ToastType } from "./components";
export type ToastOptions = Omit<UiToastData, "id">;
export type ToastProviderLabels = ToastLabels;

export interface ToastContextValue {
	toasts: UiToastData[];
	showToast: (options: ToastOptions) => string;
	removeToast: (id: string) => void;
	clearToasts: () => void;
	success: (
		title: string,
		message?: string,
		description?: string,
		showDescriptionPreview?: boolean,
		expandable?: boolean,
	) => string;
	error: (
		title: string,
		message?: string,
		description?: string,
		showDescriptionPreview?: boolean,
		expandable?: boolean,
	) => string;
	warning: (
		title: string,
		message?: string,
		description?: string,
		showDescriptionPreview?: boolean,
		expandable?: boolean,
	) => string;
	info: (
		title: string,
		message?: string,
		description?: string,
		showDescriptionPreview?: boolean,
		expandable?: boolean,
	) => string;
}

export interface ToastProviderProps {
	children: ReactNode;
	labels?: Partial<ToastProviderLabels>;
	maxToasts?: number;
	defaultDuration?: number;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

interface ToastTimer {
	remaining: number;
	startedAt: number;
	timeoutId: number;
	paused?: boolean;
}

function createToastId() {
	if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
		return crypto.randomUUID();
	}

	return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function buildToast(
	type: ToastType,
	title: string,
	message?: string,
	description?: string,
	showDescriptionPreview?: boolean,
	expandable?: boolean,
): ToastOptions {
	return {
		type,
		title,
		message,
		description,
		showDescriptionPreview,
		expandable,
	};
}

export function ToastProvider({
	children,
	labels,
	maxToasts = TOAST_CONFIG.maxToasts,
	defaultDuration,
}: ToastProviderProps) {
	const [toasts, setToasts] = useState<UiToastData[]>([]);
	const timersRef = useRef(new Map<string, ToastTimer>());
	useEffect(() => {
		const timers = timersRef.current;
		return () => {
			timers.forEach((timer) => {
				window.clearTimeout(timer.timeoutId);
			});
			timers.clear();
		};
	}, []);
	useEffect(() => {
		const active = new Set(toasts.map((toast) => toast.id));
		for (const [id, timer] of timersRef.current) {
			if (!active.has(id)) {
				window.clearTimeout(timer.timeoutId);
				timersRef.current.delete(id);
			}
		}
	}, [toasts]);

	const removeToast = useCallback((id: string) => {
		const timer = timersRef.current.get(id);
		if (timer) {
			window.clearTimeout(timer.timeoutId);
			timersRef.current.delete(id);
		}

		setToasts((currentToasts) =>
			currentToasts.filter((toast) => toast.id !== id),
		);
	}, []);

	const clearToasts = useCallback(() => {
		timersRef.current.forEach((timer) => {
			window.clearTimeout(timer.timeoutId);
		});
		timersRef.current.clear();
		setToasts([]);
	}, []);

	const scheduleToastRemoval = useCallback(
		(id: string, duration: number) => {
			if (duration <= 0 || typeof window === "undefined") return;
			const previous = timersRef.current.get(id);
			if (previous) window.clearTimeout(previous.timeoutId);

			const timeoutId = window.setTimeout(() => removeToast(id), duration);

			timersRef.current.set(id, {
				remaining: duration,
				startedAt: Date.now(),
				timeoutId,
			});
		},
		[removeToast],
	);

	const showToast = useCallback(
		(options: ToastOptions) => {
			const id = createToastId();
			const duration =
				options.duration ??
				defaultDuration ??
				TOAST_CONFIG.duration[options.type];
			const toast: UiToastData = {
				id,
				...options,
				duration,
			};

			setToasts((currentToasts) => {
				const nextToasts = [...currentToasts, toast];
				return nextToasts.slice(-Math.max(1, maxToasts));
			});
			if (!options.persistent && duration) {
				scheduleToastRemoval(id, duration);
			}

			return id;
		},
		[defaultDuration, maxToasts, scheduleToastRemoval],
	);

	const pauseToast = useCallback((id: string) => {
		const timer = timersRef.current.get(id);
		if (!timer || timer.paused) return;

		window.clearTimeout(timer.timeoutId);
		timersRef.current.set(id, {
			...timer,
			remaining: Math.max(0, timer.remaining - (Date.now() - timer.startedAt)),
			paused: true,
		});
	}, []);

	const resumeToast = useCallback(
		(id: string) => {
			const timer = timersRef.current.get(id);
			if (!timer || !timer.paused) return;
			if (timer.remaining <= 0) {
				removeToast(id);
				return;
			}

			scheduleToastRemoval(id, timer.remaining);
		},
		[scheduleToastRemoval, removeToast],
	);

	const stopToastAutoClose = useCallback((id: string) => {
		const timer = timersRef.current.get(id);
		if (timer) {
			window.clearTimeout(timer.timeoutId);
			timersRef.current.delete(id);
		}

		setToasts((currentToasts) =>
			currentToasts.map((toast) =>
				toast.id === id ? { ...toast, persistent: true } : toast,
			),
		);
	}, []);

	const value = useMemo<ToastContextValue>(
		() => ({
			toasts,
			showToast,
			removeToast,
			clearToasts,
			success: (...args) => showToast(buildToast("success", ...args)),
			error: (...args) => showToast(buildToast("error", ...args)),
			warning: (...args) => showToast(buildToast("warning", ...args)),
			info: (...args) => showToast(buildToast("info", ...args)),
		}),
		[clearToasts, removeToast, showToast, toasts],
	);

	return (
		<ToastContext.Provider value={value}>
			{children}
			<ToastViewport
				toasts={toasts}
				labels={labels}
				onClose={removeToast}
				onPause={pauseToast}
				onResume={resumeToast}
				onStopAutoClose={stopToastAutoClose}
			/>
		</ToastContext.Provider>
	);
}

export function useToast(): ToastContextValue {
	const context = useContext(ToastContext);

	if (!context) {
		throw new Error("useToast must be used within ToastProvider");
	}

	return context;
}
