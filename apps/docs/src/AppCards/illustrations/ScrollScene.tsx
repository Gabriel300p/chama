import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useSyncExternalStore } from "react";
import { type IllustrationKey, illustrations } from "./layers";

function subscribeCompact(listener: () => void) {
	const query = window.matchMedia("(max-width: 1023px)");
	query.addEventListener("change", listener);
	return () => query.removeEventListener("change", listener);
}
const isCompact = () => window.matchMedia("(max-width: 1023px)").matches;

export function ScrollScene({
	app,
	onError,
}: {
	app: IllustrationKey;
	onError: () => void;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const compact = useSyncExternalStore(subscribeCompact, isCompact);
	const item = illustrations[app];
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start 90%", "end 15%"],
	});
	const distance = compact ? 8 : 16;
	const baseY = useTransform(
		scrollYProgress,
		[0, 0.5, 1],
		[distance / 2, 0, -distance / 2],
	);
	const detailY = useTransform(
		scrollYProgress,
		[0, 0.5, 1],
		[distance, 0, -distance],
	);
	const detailX = useTransform(
		scrollYProgress,
		[0, 0.5, 1],
		[(-distance / 3) * item.direction, 0, (distance / 3) * item.direction],
	);
	const baseRotation = useTransform(
		scrollYProgress,
		[0, 0.5, 1],
		[item.direction, 0, -item.direction],
	);
	const detailRotation = useTransform(
		scrollYProgress,
		[0, 0.5, 1],
		[
			-item.direction * (compact ? 2 : 4),
			0,
			item.direction * (compact ? 2 : 4),
		],
	);
	return (
		<div ref={ref} className="relative h-full w-full" data-scroll-scene={app}>
			<motion.img
				data-scene-layer="base"
				className="absolute inset-0 h-full w-full object-contain"
				src={item.base}
				width="768"
				height="768"
				alt=""
				decoding="async"
				draggable="false"
				onError={onError}
				style={{ y: baseY, rotate: baseRotation }}
			/>
			<motion.img
				data-scene-layer="detail"
				className="absolute inset-0 h-full w-full object-contain"
				src={item.detail}
				width="768"
				height="768"
				alt=""
				decoding="async"
				draggable="false"
				onError={onError}
				style={{ x: detailX, y: detailY, rotate: detailRotation }}
			/>
		</div>
	);
}
