import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

function PageEntrance({
	children,
	identity,
}: {
	children: ReactNode;
	identity: string;
}) {
	const reduced = useReducedMotion();
	return (
		<motion.div
			key={identity}
			initial={reduced ? false : { opacity: 0, y: 10 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
		>
			{children}
		</motion.div>
	);
}

export { PageEntrance };
