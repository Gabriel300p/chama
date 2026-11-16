import logoLayout from "@chama/assets/brand/logo-layout.json";
import logoLight from "@chama/assets/logos/chama-horizontal-colorido.svg";
import logoDark from "@chama/assets/logos/chama-horizontal-reverso.svg";
import symbol from "@chama/assets/logos/chama-simbolo-colorido.svg";
import verticalLight from "@chama/assets/logos/chama-vertical-colorido.svg";
import verticalDark from "@chama/assets/logos/chama-vertical-reverso.svg";
import { type MotionValue, motion, useTransform } from "framer-motion";
import { useId, useSyncExternalStore } from "react";
import { getTheme, subscribeTheme } from "../theme";
import type { LogoVariant } from "./types";

export function LogoAnimation({
	variant,
	progress,
	stacked = false,
}: {
	variant: LogoVariant;
	progress: MotionValue<number>;
	stacked?: boolean;
}) {
	const id = useId().replace(/:/g, "");
	const theme = useSyncExternalStore(subscribeTheme, getTheme);
	const late = variant === "outro";
	const symbolOpacity = useTransform(
		progress,
		late ? [0, 0.2, 0.55, 1] : [0, 0.08, 0.32, 1],
		[0, 0, 1, 1],
	);
	const wordOpacity = useTransform(
		progress,
		late ? [0, 0.3, 0.7, 1] : [0, 0.2, 0.55, 1],
		[0, 0, 1, 1],
	);
	const symbolY = useTransform(progress, [0, 0.4, 1], [8, 0, 0]);
	const wordX = useTransform(progress, [0, 0.2, 0.6, 1], [8, 8, 0, 0]);
	const breathe = useTransform(progress, [0, 0.5, 1], [1, 0.55, 1]);
	const lineX = useTransform(progress, [0, 0.65, 1], [-24, 0, 0]);
	const lineRightX = useTransform(progress, [0, 0.65, 1], [24, 0, 0]);
	const lineOpacity = useTransform(
		progress,
		[0, 0.25, 0.7, 1],
		[0, 0.22, 0.12, 0.12],
	);
	const logo = stacked
		? theme === "dark"
			? verticalDark
			: verticalLight
		: theme === "dark"
			? logoDark
			: logoLight;
	const { width, height, symbolSplit } = stacked
		? logoLayout.vertical
		: logoLayout.horizontal;
	const decorated = variant === "outro" || variant === "social";
	return (
		<div
			className="relative flex h-full w-full items-center justify-center"
			data-logo-animation={variant}
			aria-hidden="true"
		>
			{decorated && (
				<svg
					className="pointer-events-none absolute inset-0 h-full w-full text-brand-link"
					viewBox="0 0 480 320"
					fill="none"
					aria-hidden="true"
				>
					<motion.path
						d="M-40 300C20 300 20 90 145 90C215 90 210 230 240 230"
						stroke="currentColor"
						strokeWidth="1.5"
						style={{ x: lineX, opacity: lineOpacity }}
					/>
					<motion.path
						d="M520 20C460 20 460 230 335 230C265 230 270 90 240 90"
						stroke="currentColor"
						strokeWidth="1.5"
						style={{ x: lineRightX, opacity: lineOpacity }}
					/>
				</svg>
			)}
			{variant === "loading" ? (
				<motion.img
					className="h-20 w-20 object-contain"
					src={symbol}
					width="80"
					height="80"
					alt=""
					style={{ opacity: breathe }}
				/>
			) : (
				<svg
					className="relative w-full max-w-lg overflow-visible"
					viewBox={`0 0 ${width} ${height}`}
					fill="none"
					aria-hidden="true"
				>
					<defs>
						<clipPath id={`${id}-symbol`}>
							<rect
								width={stacked ? width : symbolSplit}
								height={stacked ? symbolSplit : height}
							/>
						</clipPath>
						<clipPath id={`${id}-word`}>
							<rect
								x={stacked ? 0 : symbolSplit}
								y={stacked ? symbolSplit : 0}
								width={stacked ? width : width - symbolSplit}
								height={stacked ? height - symbolSplit : height}
							/>
						</clipPath>
					</defs>
					<motion.g style={{ opacity: symbolOpacity, y: symbolY }}>
						<g clipPath={`url(#${id}-symbol)`}>
							<image href={logo} width={width} height={height} />
						</g>
					</motion.g>
					<motion.g style={{ opacity: wordOpacity, x: wordX }}>
						<g clipPath={`url(#${id}-word)`}>
							<image href={logo} width={width} height={height} />
						</g>
					</motion.g>
				</svg>
			)}
		</div>
	);
}
