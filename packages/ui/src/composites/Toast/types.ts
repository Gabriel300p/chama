import type { ReactNode } from "react";

type ToastType = "success" | "error" | "warning" | "info";
interface ToastAction {
	label: string;
	onClick: () => void;
}
interface ToastOptions {
	type: ToastType;
	title: string;
	message?: string;
	description?: string;
	duration?: number;
	persistent?: boolean;
	expandable?: boolean;
	action?: ToastAction;
}
interface ToastData extends ToastOptions {
	id: string;
}
interface ToastContextValue {
	showToast: (options: ToastOptions) => string;
	removeToast: (id: string) => void;
	clearToasts: () => void;
	success: (title: string, message?: string) => string;
	error: (title: string, message?: string) => string;
	warning: (title: string, message?: string) => string;
	info: (title: string, message?: string) => string;
}
interface ToastProviderProps {
	children: ReactNode;
	maxToasts?: number;
	defaultDuration?: number;
}
const TOAST_CONFIG = {
	duration: { success: 5000, error: 7000, warning: 6000, info: 5000 },
	maxToasts: 5,
} as const;
export { TOAST_CONFIG };
export type {
	ToastType,
	ToastAction,
	ToastOptions,
	ToastData,
	ToastContextValue,
	ToastProviderProps,
};
