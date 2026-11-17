import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useMotionPreference } from "../../../shared/components/BrandMotion/useMotionPreference";
export function AnimatedNavContent({
	id,
	open,
	children,
	onReveal,
}: {
	id: string;
	open: boolean;
	children: ReactNode;
	onReveal: (id: string) => void;
}) {
	const reduced = useMotionPreference();
	return (
		<motion.div
			id={id}
			data-nav-content
			aria-hidden={!open}
			inert={!open}
			initial={false}
			onAnimationComplete={open ? () => onReveal(id) : undefined}
			animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
			transition={{ duration: reduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
			className="overflow-hidden"
		>
			<div className="space-y-1 py-1">{children}</div>
		</motion.div>
	);
}
