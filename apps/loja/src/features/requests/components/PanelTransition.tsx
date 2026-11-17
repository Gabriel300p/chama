import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { type ReactNode, useEffect, useRef } from "react";

function PanelTransition({
	identity,
	children,
	focus = false,
}: {
	identity: string;
	children: ReactNode;
	focus?: boolean;
}) {
	const reduced = useReducedMotion();
	const panel = useRef<HTMLDivElement>(null);
	useEffect(() => {
		// Outgoing content remains visible briefly, but must leave keyboard/AT navigation.
		const stages = Array.from(
			panel.current?.querySelectorAll<HTMLElement>("[data-request-stage]") ??
				[],
		);
		for (const stage of stages) {
			const outgoing = stage.dataset.requestStage !== identity;
			stage.inert = outgoing;
			stage.setAttribute("aria-hidden", String(outgoing));
		}
		if (!focus) return;
		const frame = requestAnimationFrame(() => {
			const stage = Array.from(
				panel.current?.querySelectorAll<HTMLElement>("[data-request-stage]") ??
					[],
			).find((node) => node.dataset.requestStage === identity);
			stage
				?.querySelector<HTMLElement>(
					"[data-panel-heading], input[name=reference]",
				)
				?.focus({ preventScroll: true });
			if (window.matchMedia("(max-width: 899px)").matches) {
				panel.current?.scrollIntoView({
					block: "start",
					behavior: reduced ? "instant" : "smooth",
				});
			}
		});
		return () => cancelAnimationFrame(frame);
	}, [identity, focus, reduced]);
	return (
		<motion.div
			layout={reduced ? false : "size"}
			transition={{ layout: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }}
			className="relative min-w-0 overflow-hidden rounded-2xl bg-card p-5 md:rounded-3xl md:p-8"
			ref={panel}
		>
			<AnimatePresence mode="popLayout" initial={false}>
				<motion.div
					key={identity}
					data-request-stage={identity}
					initial="hidden"
					animate="visible"
					exit="exit"
					variants={{
						hidden: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 8 },
						visible: { opacity: 1, y: 0 },
						exit: { opacity: 0, y: reduced ? 0 : -6 },
					}}
					transition={{
						duration: reduced ? 0 : 0.24,
						ease: [0.22, 1, 0.36, 1],
					}}
				>
					{children}
				</motion.div>
			</AnimatePresence>
		</motion.div>
	);
}

export { PanelTransition };
