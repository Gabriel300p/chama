/**
 * 🎬 Animation wrapper components
 * Provides consistent motion animations across the application
 */
import { motion, useReducedMotion } from "framer-motion";
import type { ComponentProps, ReactNode } from "react";
import React from "react";
import {
	fadeInVariants,
	listItemVariants,
	scaleInVariants,
	slideInVariants,
} from "./variants";

const VARIANT_MAP = {
	fadeIn: fadeInVariants,
	slideIn: slideInVariants,
	scaleIn: scaleInVariants,
} as const;

interface AnimatedBoxProps extends ComponentProps<typeof motion.div> {
	children: ReactNode;
	variant?: keyof typeof VARIANT_MAP;
}

export function AnimatedBox({
	children,
	variant = "fadeIn",
	className,
	...props
}: AnimatedBoxProps) {
	const prefersReducedMotion = useReducedMotion();
	const variants = VARIANT_MAP[variant];

	return (
		<motion.div
			variants={variants}
			initial="hidden"
			animate="visible"
			exit="exit"
			transition={prefersReducedMotion ? { duration: 0 } : undefined}
			className={className}
			{...props}
		>
			{children}
		</motion.div>
	);
}

interface AnimatedListProps {
	children: ReactNode;
	className?: string;
	itemClassName?: string;
}

export function AnimatedList({
	children,
	className,
	itemClassName,
}: AnimatedListProps) {
	const prefersReducedMotion = useReducedMotion();
	const items = React.Children.toArray(children);

	return (
		<motion.div initial="hidden" animate="visible" className={className}>
			{items.map((child, i) => (
				<motion.div
					key={(child as React.ReactElement).key ?? i}
					variants={listItemVariants}
					custom={i}
					className={itemClassName}
					transition={prefersReducedMotion ? { duration: 0 } : undefined}
				>
					{child}
				</motion.div>
			))}
		</motion.div>
	);
}
