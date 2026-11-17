import { type MotionStyle, motion } from "framer-motion";
import { type IllustrationKey, illustrations } from "./layers";
/** The approved WebP layers also provide the resting composition without scroll motion. */
export function SceneLayers({
	app,
	onError,
	baseStyle,
	detailStyle,
	staticScene = false,
}: {
	app: IllustrationKey;
	onError: () => void;
	baseStyle?: MotionStyle;
	detailStyle?: MotionStyle;
	staticScene?: boolean;
}) {
	const item = illustrations[app];
	return (
		<div
			className="relative h-full w-full"
			data-static-scene={staticScene ? app : undefined}
		>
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
				style={baseStyle}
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
				style={detailStyle}
			/>
		</div>
	);
}
