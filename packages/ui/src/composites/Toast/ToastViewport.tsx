import { Toast } from "radix-ui";
import { createPortal } from "react-dom";
import { Styles } from "./styles";
import { ToastItem } from "./ToastItem";
import type { ToastData } from "./types";

function ToastViewport({
	toasts,
	onClose,
}: {
	toasts: ToastData[];
	onClose: (id: string) => void;
}) {
	return (
		<>
			{toasts
				.slice()
				.reverse()
				.map((toast) => (
					<ToastItem key={toast.id} toast={toast} onClose={onClose} />
				))}
			{typeof document !== "undefined" &&
				createPortal(
					<Toast.Viewport
						className={Styles.viewport}
						label="Notificações ({hotkey})"
					/>,
					document.body,
				)}
		</>
	);
}
export { ToastViewport };
