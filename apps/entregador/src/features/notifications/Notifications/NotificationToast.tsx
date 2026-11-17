import { BellIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import { StoreMark } from "../../../shared/StoreMark";
import type { ToastBatch } from "./model";

export function NotificationToast({
	batch,
	phase,
	reduced,
	entered,
	exited,
}: {
	batch: ToastBatch | null;
	phase: string;
	reduced: boolean;
	entered: (id: number) => void;
	exited: (id: number) => void;
}) {
	const show = batch && (phase === "entering" || phase === "visible");
	const signal = batch?.signals.length === 1 ? batch.signals[0] : null;
	return createPortal(
		<div
			className="notification-toast-layer"
			data-phase={phase}
			aria-hidden="true"
		>
			<AnimatePresence
				onExitComplete={() => {
					if (batch) exited(batch.id);
				}}
			>
				{show && (
					<motion.div
						key={batch.id}
						className="notification-toast"
						data-toast-id={batch.id}
						initial="initial"
						animate="visible"
						exit="exit"
						variants={{
							initial: {
								opacity: 0,
								y: reduced ? 0 : -12,
								scale: reduced ? 1 : 0.98,
							},
							visible: { opacity: 1, y: 0, scale: 1 },
							exit: {
								opacity: 0,
								y: reduced ? 0 : -6,
								transition: {
									duration: reduced ? 0.08 : 0.18,
									ease: [0.22, 1, 0.36, 1],
								},
							},
						}}
						transition={{
							duration: reduced ? 0.08 : 0.26,
							ease: [0.22, 1, 0.36, 1],
						}}
						onAnimationComplete={(definition) => {
							if (definition === "visible") entered(batch.id);
						}}
					>
						{signal ? (
							<StoreMark
								storeId={signal.contact.storeId}
								store={signal.contact.store}
							/>
						) : (
							<span className="toast-bell">
								<BellIcon weight="bold" />
							</span>
						)}
						<div>
							<strong>{batch.title}</strong>
							<span>{batch.detail}</span>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>,
		document.body,
	);
}
