import {
	BicycleIcon,
	ChatCircleDotsIcon,
	StorefrontIcon,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";

function ContactScene() {
	const reduced = useReducedMotion();
	return (
		<div
			aria-hidden="true"
			className="relative mx-auto mb-7 mt-2 h-40 w-72 max-w-full"
		>
			<div className="absolute inset-x-6 inset-y-3 rounded-full bg-(--scene)/40" />
			<svg
				viewBox="0 0 288 160"
				fill="none"
				className="absolute inset-0 size-full text-(--scene-foreground)/40"
				aria-hidden="true"
			>
				<path
					d="M68 96C112 96 102 53 149 53S181 110 226 110"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeDasharray="3 7"
				/>
				<circle cx="68" cy="96" r="4" fill="currentColor" />
				<circle cx="226" cy="110" r="4" fill="currentColor" />
			</svg>
			<motion.div
				initial={reduced ? false : { y: 8, rotate: -8, opacity: 0 }}
				animate={{ y: 0, rotate: -5, opacity: 1 }}
				transition={{ duration: 0.4 }}
				className="absolute left-3 top-12 grid size-20 place-items-center rounded-3xl bg-(--scene) text-(--scene-foreground) shadow-lg"
			>
				<StorefrontIcon size={38} weight="light" />
			</motion.div>
			<motion.div
				initial={reduced ? false : { y: 10, scale: 0.9, opacity: 0 }}
				animate={{ y: 0, scale: 1, opacity: 1 }}
				transition={{ duration: 0.35, delay: reduced ? 0 : 0.1 }}
				className="absolute left-28 top-3 grid size-14 place-items-center rounded-2xl rounded-bl-sm bg-primary text-primary-foreground shadow-lg"
			>
				<ChatCircleDotsIcon size={28} weight="regular" />
			</motion.div>
			<motion.div
				initial={reduced ? false : { x: -10, opacity: 0 }}
				animate={{ x: 0, opacity: 1 }}
				transition={{ duration: 0.4, delay: reduced ? 0 : 0.16 }}
				className="absolute right-1 top-20 grid h-16 w-20 rotate-6 place-items-center rounded-2xl bg-field text-(--scene-foreground) shadow-lg"
			>
				<BicycleIcon size={39} weight="light" />
			</motion.div>
		</div>
	);
}

export { ContactScene };
