export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastAction {
	label: string;
	onClick: () => void;
}

export interface ToastData {
	id: string;
	type: ToastType;
	variant?: "default" | "brand";
	title: string;
	message?: string;
	description?: string;
	duration?: number;
	expandable?: boolean;
	showDescriptionPreview?: boolean;
	showStopMessage?: boolean;
	persistent?: boolean;
	action?: ToastAction;
}

export interface ToastLabels {
	close: string;
	closeNotification: string;
	notifications: string;
	expandMessage: string;
	collapseMessage: string;
	autoCloseMessage: (seconds: number) => string;
	stopAutoClose: string;
}

export const TOAST_CONFIG = {
	duration: {
		success: 5000,
		error: 7000,
		warning: 6000,
		info: 5000,
	},
	maxToasts: 5,
	maxWidth: 420,
	spacing: 16,
} as const;

export const DEFAULT_TOAST_LABELS: ToastLabels = {
	close: "Fechar",
	closeNotification: "Fechar notificação",
	notifications: "Notificações",
	expandMessage: "Ver mais",
	collapseMessage: "Ver menos",
	autoCloseMessage: (seconds) => `Este aviso fecha em ${seconds}s.`,
	stopAutoClose: "Manter aberto",
};
