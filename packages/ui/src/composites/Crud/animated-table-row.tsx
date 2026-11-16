import { motion, useReducedMotion } from "framer-motion";
import type { ComponentProps } from "react";

export function AnimatedTableRow({
	children,
	index = 0,
	className,
	...props
}: ComponentProps<typeof motion.tr> & { index?: number }) {
	const prefersReducedMotion = useReducedMotion();

	return (
		<motion.tr
			initial={{ opacity: 0, x: -10 }}
			animate={{ opacity: 1, x: 0 }}
			exit={{ opacity: 0, x: 10 }}
			transition={
				prefersReducedMotion
					? { duration: 0 }
					: { delay: index * 0.03, duration: 0.2 }
			}
			className={className}
			{...props}
		>
			{children}
		</motion.tr>
	);
}
