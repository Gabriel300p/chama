import {
	animate,
	motion,
	useMotionValue,
	useReducedMotion,
	useTransform,
} from "framer-motion";
import { useEffect } from "react";

const formatter = new Intl.NumberFormat("pt-BR");
export function AnimatedNumber({ value }: { value: number }) {
	const reduced = useReducedMotion();
	const current = useMotionValue(value);
	const display = useTransform(current, (n) => formatter.format(Math.round(n)));
	useEffect(() => {
		if (reduced) {
			current.set(value);
			return;
		}
		const animation = animate(current, value, {
			duration: 0.35,
			ease: "easeOut",
		});
		return () => animation.stop();
	}, [current, value, reduced]);
	return (
		<>
			<motion.span aria-hidden="true" className="tabular-nums">
				{display}
			</motion.span>
			<span className="sr-only">{formatter.format(value)}</span>
		</>
	);
}
