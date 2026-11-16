export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastAction {
	label: string;
	onClick: () => void;
}

export interface ToastData {
	id: string;
	type: ToastType;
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

const TOAST_CLASSES = [
	"relative",
	"flex",
	"w-full",
	"max-w-md",
	"items-start",
	"gap-3",
	"rounded-xl",
	"rounded-bl-sm",
	"border",
	"border-border",
	"bg-card",
	"p-4",
	"text-foreground",
	"shadow-xl",
	"shadow-neutral-800/50",
	"backdrop-blur-md",
	"transition-all",
	"duration-300",
	"ease-out",
	"hover:scale-[1.02]",
	"motion-reduce:transition-none",
	"motion-reduce:hover:scale-100",
	"hover:shadow-2xl",
	"dark:border-border",
	"dark:bg-secondary",
	"dark:text-foreground",
].join(" ");

const ICON_CLASSES: Record<ToastType, string> = {
	success: "h-5 w-5 flex-shrink-0 text-success",
	error: "h-5 w-5 flex-shrink-0 text-destructive",
	warning: "h-5 w-5 flex-shrink-0 text-warning",
	info: "h-5 w-5 flex-shrink-0 text-info",
};

const PROGRESS_BAR_CLASSES: Record<ToastType, string> = {
	success:
		"absolute bottom-0 left-0 h-1 w-full rounded-b-xl bg-success transition-all duration-100 ease-linear",
	error:
		"absolute bottom-0 left-0 h-1 w-full rounded-b-xl bg-destructive transition-all duration-100 ease-linear",
	warning:
		"absolute bottom-0 left-0 h-1 w-full rounded-b-xl bg-warning transition-all duration-100 ease-linear",
	info: "absolute bottom-0 left-0 h-1 w-full rounded-b-xl bg-info transition-all duration-100 ease-linear",
};

export function getToastClasses(): string {
	return TOAST_CLASSES;
}

export function getIconClasses(type: ToastType): string {
	return ICON_CLASSES[type];
}

export function getProgressBarClasses(type: ToastType): string {
	return PROGRESS_BAR_CLASSES[type];
}
