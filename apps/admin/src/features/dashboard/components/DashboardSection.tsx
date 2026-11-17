import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

function DashboardSection({
	children,
	className,
	delay = 0,
}: {
	children: ReactNode;
	className?: string;
	delay?: number;
}) {
	const reduced = useReducedMotion();
	return (
		<motion.div
			className={className}
			initial={reduced ? false : { opacity: 0, y: 8 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{
				duration: reduced ? 0 : 0.32,
				delay: reduced ? 0 : delay,
				ease: [0.22, 1, 0.36, 1],
			}}
		>
			{children}
		</motion.div>
	);
}
export { DashboardSection };
