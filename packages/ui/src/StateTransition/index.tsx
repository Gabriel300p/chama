import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** B-Boss motion-wrapper pattern: scoped to changed content, not page entrances. */
function StateTransition({
	children,
	identity,
	className,
}: {
	children: ReactNode;
	identity: string;
	className?: string;
}) {
	const reduced = useReducedMotion();
	return (
		<motion.div
			key={identity}
			className={className}
			initial={reduced ? false : { opacity: 0.6, y: 5 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: reduced ? 0 : 0.18, ease: [0.23, 1, 0.32, 1] }}
		>
			{children}
		</motion.div>
	);
}
export { StateTransition };
