import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createPortal } from "react-dom";
import { ToastItem } from "./ToastItem";
import {
	DEFAULT_TOAST_LABELS,
	TOAST_CONFIG,
	type ToastData,
	type ToastLabels,
} from "./types";

export interface ToastViewportProps {
	toasts: ToastData[];
	labels?: Partial<ToastLabels>;
	onClose: (id: string) => void;
	onPause?: (id: string) => void;
	onResume?: (id: string) => void;
	onStopAutoClose?: (id: string) => void;
}

export function ToastViewport({
	toasts,
	labels,
	onClose,
	onPause,
	onResume,
	onStopAutoClose,
}: ToastViewportProps) {
	const reducedMotion = useReducedMotion();
	const resolvedLabels = { ...DEFAULT_TOAST_LABELS, ...labels };

	if (typeof document === "undefined") {
		return null;
	}

	return createPortal(
		<section
			className="pointer-events-none fixed top-4 right-4 z-[100] flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] flex-col-reverse overflow-y-auto"
			style={{ maxWidth: TOAST_CONFIG.maxWidth }}
			aria-label={resolvedLabels.notifications}
			aria-live="polite"
		>
			<style>
				{
					"@keyframes bboss-toast-progress { from { transform: scaleX(1); } to { transform: scaleX(0); } }"
				}
			</style>
			<AnimatePresence mode="popLayout" initial={false}>
				{toasts.map((toast) => (
					<motion.div
						key={toast.id}
						className="pointer-events-auto"
						layout={!reducedMotion}
						layoutId={toast.id}
					>
						<ToastItem
							toast={toast}
							labels={resolvedLabels}
							onClose={onClose}
							onPause={onPause}
							onResume={onResume}
							onStopAutoClose={onStopAutoClose}
						/>
					</motion.div>
				))}
			</AnimatePresence>
		</section>,
		document.body,
	);
}
