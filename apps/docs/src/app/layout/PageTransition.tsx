import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { useMotionPreference } from "../../shared/components/BrandMotion/useMotionPreference";
import { pageTransition } from "../../shared/components/motion";

function PageTransition({
	routeKey,
	children,
	onReady,
}: {
	routeKey: string;
	children: ReactNode;
	onReady?: (route: string) => void;
}) {
	const reduced = useMotionPreference();
	useEffect(() => {
		if (reduced) onReady?.(routeKey);
	}, [reduced, routeKey, onReady]);
	return (
		<motion.div
			key={routeKey}
			className="docs-page-motion"
			data-route={routeKey}
			initial={reduced ? false : "enter"}
			animate="visible"
			onAnimationComplete={() => onReady?.(routeKey)}
			variants={{
				enter: { opacity: 0, y: 8 },
				visible: {
					opacity: 1,
					y: 0,
					transition: {
						...pageTransition,
						duration: reduced ? 0 : 0.28,
						staggerChildren: reduced ? 0 : 0.035,
					},
				},
			}}
		>
			{children}
		</motion.div>
	);
}
export { PageTransition };
