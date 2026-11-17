import {
	ArrowRightIcon,
	CheckIcon,
	CircleNotchIcon,
	PaperPlaneTiltIcon,
	PlusIcon,
} from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ComponentProps } from "react";

function RequestAction({
	state = "review",
	disabled,
	...props
}: ComponentProps<"button"> & {
	state?: "review" | "confirm" | "sending" | "sent" | "new";
}) {
	const reduced = useReducedMotion();
	const label = {
		review: "Revisar solicitação",
		new: "Nova solicitação",
		confirm: "Confirmar e pedir retorno",
		sending: "Enviando…",
		sent: "Retorno solicitado",
	}[state];
	const Icon = {
		review: ArrowRightIcon,
		new: PlusIcon,
		confirm: PaperPlaneTiltIcon,
		PlusIcon,
		sending: CircleNotchIcon,
		sent: CheckIcon,
	}[state];
	return (
		<button
			{...props}
			disabled={disabled || state === "sending" || state === "sent"}
			aria-busy={state === "sending"}
			className="group relative flex min-h-14 w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl bg-(--request-action) px-3 py-4 text-sm font-bold text-(--request-action-foreground) shadow-[0_4px_0_var(--request-action-pressed),0_10px_24px_-14px_var(--request-action)] transition-[transform,box-shadow,background-color] duration-150 hover:bg-(--request-action-hover) motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0.5 active:shadow-none disabled:pointer-events-none disabled:opacity-80 motion-reduce:transition-none sm:text-base"
		>
			<AnimatePresence mode="wait" initial={false}>
				<motion.span
					key={state}
					className="flex items-center justify-center gap-3"
					initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 5 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: reduced ? 0 : -5 }}
					transition={{ duration: reduced ? 0 : 0.12 }}
				>
					{label}
					<Icon
						weight="bold"
						size={20}
						className={state === "sending" ? "motion-safe:animate-spin" : ""}
						aria-hidden="true"
					/>
				</motion.span>
			</AnimatePresence>
		</button>
	);
}

export { RequestAction };
