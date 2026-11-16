import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { pageTransition } from "../motion";

function PageTransition({
	routeKey,
	children,
}: {
	routeKey: string;
	children: ReactNode;
}) {
	const reduced = useReducedMotion();
	return (
		<MotionConfig reducedMotion="user">
			<motion.div
				key={routeKey}
				className="docs-page-motion"
				data-route={routeKey}
				initial={reduced ? false : { opacity: 0, y: 6 }}
				animate={{ opacity: 1, y: 0 }}
				transition={reduced ? { duration: 0 } : pageTransition}
			>
				{children}
			</motion.div>
		</MotionConfig>
	);
}

export { PageTransition };
