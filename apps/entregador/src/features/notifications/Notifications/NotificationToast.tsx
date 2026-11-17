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
			className={
				"notification-toast-layer fixed top-[calc(env(safe-area-inset-top,_0px)_+_12px)] left-[50%] w-[min(100%,_480px)] py-0 px-4 z-80 pointer-events-none"
			}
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
						className={
							"notification-toast flex items-center gap-3 py-3.5 px-4 border border-solid border-[#ffffff0c] rounded-[18px] bg-(--surface-raised) shadow-[0_12px_28px_#0006] text-[#f2f1ef] font-[family-name:var(--font-body)] [&_>_div]:min-w-0 [&_strong]:block [&_strong]:font-[650] [&_strong]:text-size-body [&_strong]:leading-[1.35] [&_strong]:font-[family-name:var(--font-display)] [&_>_div_>_span]:block [&_>_div_>_span]:text-size-xs [&_>_div_>_span]:leading-normal [&_>_div_>_span]:text-[#ccd7cf] [&_>_div_>_span]:mt-0.75 [&_>_div_>_span]:wrap-anywhere [&_.store-logo]:w-9 [&_.store-logo]:h-9 [&_.store-logo]:rounded-[11px] [&_.store-brand-mark]:w-6 [&_.store-brand-mark]:h-6 [&_.toast-bell_svg]:w-5.25 [&_.toast-bell_svg]:h-5.25 [&_.toast-bell_svg]:stroke-[none]"
						}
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
							<span
								className={
									"toast-bell grid place-items-center w-9 h-9 rounded-[11px] bg-(--surface-hover) text-[#7cc9b7]"
								}
							>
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
