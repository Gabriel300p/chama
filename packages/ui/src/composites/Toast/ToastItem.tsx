import {
	CheckCircleIcon,
	InfoIcon,
	WarningCircleIcon,
	WarningIcon,
	XIcon,
} from "@phosphor-icons/react";
import { Toast } from "radix-ui";
import { useCallback, useState } from "react";
import { cn } from "../../cn";
import { Button } from "../../primitives/Button";
import { Styles, toastVariants } from "./styles";
import { TOAST_CONFIG, type ToastData } from "./types";
import { useToastTimer } from "./useToastTimer";

const Icons = {
	success: CheckCircleIcon,
	error: WarningCircleIcon,
	warning: WarningIcon,
	info: InfoIcon,
};
function ToastItem({
	toast,
	onClose,
}: {
	toast: ToastData;
	onClose: (id: string) => void;
}) {
	const Icon = Icons[toast.type];
	const [expanded, setExpanded] = useState(false);
	const [paused, setPaused] = useState(false);
	const dismiss = useCallback(() => onClose(toast.id), [onClose, toast.id]);
	const duration = toast.duration ?? TOAST_CONFIG.duration[toast.type];
	useToastTimer(
		toast.persistent ? Number.POSITIVE_INFINITY : duration,
		paused,
		dismiss,
	);
	const message = toast.description ?? toast.message;
	return (
		<Toast.Root
			data-slot="toast"
			open
			duration={Number.POSITIVE_INFINITY}
			onOpenChange={(open) => {
				if (!open) onClose(toast.id);
			}}
			className={toastVariants({ type: toast.type })}
			onPause={() => setPaused(true)}
			onResume={() => setPaused(false)}
		>
			<Icon className={Styles.icon} aria-hidden="true" />
			<div className={Styles.copy}>
				<Toast.Title className={Styles.title}>{toast.title}</Toast.Title>
				{message && (
					<Toast.Description
						className={cn(
							Styles.message,
							toast.expandable && !expanded && "line-clamp-1",
						)}
					>
						{message}
					</Toast.Description>
				)}
				{toast.expandable && toast.description && (
					<Button
						type="button"
						variant="ghost"
						className={Styles.action}
						onClick={() => setExpanded(!expanded)}
						aria-expanded={expanded}
					>
						{expanded ? "Ver menos" : "Ver mais"}
					</Button>
				)}
				{toast.action && (
					<Toast.Action asChild altText={toast.action.label}>
						<Button
							type="button"
							variant="secondary"
							className={Styles.action}
							onClick={toast.action.onClick}
						>
							{toast.action.label}
						</Button>
					</Toast.Action>
				)}
			</div>
			<Toast.Close asChild>
				<Button
					type="button"
					variant="ghost"
					size="icon"
					className={Styles.close}
					aria-label="Fechar notificação"
				>
					<XIcon aria-hidden="true" />
				</Button>
			</Toast.Close>
			{!toast.persistent && (
				<div
					aria-hidden="true"
					className={Styles.progress}
					style={{
						animation: `chama-toast-progress ${duration}ms linear forwards`,
						animationPlayState: paused ? "paused" : "running",
					}}
				/>
			)}
		</Toast.Root>
	);
}
export { ToastItem };
