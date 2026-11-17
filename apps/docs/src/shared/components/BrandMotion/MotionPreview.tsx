import { motion, useInView } from "framer-motion";
import { useId, useRef, useState } from "react";
import { LogoAnimation } from "./LogoAnimation";
import type { LogoVariant } from "./types";
import { useMotionPlayback } from "./useMotionPlayback";
import { logoVariants } from "./variants";

export function MotionPreview({
	variant,
	number,
}: {
	variant: LogoVariant;
	number: string;
}) {
	const item = logoVariants[variant];
	const ref = useRef<HTMLElement>(null);
	const visible = useInView(ref, { amount: 0.2 });
	const { progress, playing, toggle, restart } = useMotionPlayback({
		duration: item.duration,
		loop: variant === "loading",
		active: visible,
	});
	const [portrait, setPortrait] = useState(false);
	const title = useId();
	return (
		<article
			ref={ref}
			aria-labelledby={title}
			data-motion-preview={variant}
			className="min-w-0 overflow-hidden rounded-xl bg-card"
		>
			<div className="flex items-center justify-between gap-3 px-6 pt-6 text-xs text-muted-foreground">
				<span>
					{number} / {item.use}
				</span>
				<span>{item.duration.toLocaleString("pt-BR")} s</span>
			</div>
			<div
				className="relative flex h-72 items-center justify-center overflow-hidden px-5 sm:h-80"
				role="img"
				aria-label={`Prévia da animação: ${item.use}`}
			>
				<div
					className={
						variant === "social"
							? `h-60 ${portrait ? "aspect-[9/16]" : "aspect-square"} rounded-lg bg-muted p-4`
							: "h-full w-full px-2 sm:px-5"
					}
				>
					<LogoAnimation
						variant={variant}
						progress={progress}
						stacked={variant === "social" && portrait}
					/>
				</div>
			</div>
			<div className="px-6 pb-6">
				<h2
					id={title}
					className="themed:font-brand-heading themed:font-display font-display text-xl font-medium"
				>
					{item.title}
				</h2>
				<p className="mt-3 min-h-18 text-sm leading-relaxed text-muted-foreground">
					{item.description}
				</p>
				<div className="mt-5 flex flex-wrap items-center gap-2">
					<button
						type="button"
						onClick={toggle}
						aria-label={`${playing ? "Pausar" : "Reproduzir"}: ${item.use}`}
						className="min-h-11 rounded-lg bg-secondary px-4 text-sm font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring hover:bg-muted"
					>
						{playing ? "Pausar" : "Reproduzir"}
					</button>
					<button
						type="button"
						onClick={restart}
						aria-label={`Reiniciar: ${item.use}`}
						className="min-h-11 rounded-lg px-3 text-sm text-brand-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring hover:bg-secondary"
					>
						Reiniciar
					</button>
					{variant === "social" && (
						<button
							type="button"
							aria-pressed={portrait}
							onClick={() => setPortrait(!portrait)}
							className="ml-auto min-h-11 rounded-lg px-3 text-sm text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring hover:bg-secondary"
						>
							{portrait ? "9:16" : "1:1"}
						</button>
					)}
				</div>
				<div
					className="mt-5 h-0.5 overflow-hidden rounded-full bg-border"
					aria-hidden="true"
				>
					<motion.div
						className="h-full origin-left bg-editorial"
						style={{ scaleX: progress }}
					/>
				</div>
			</div>
		</article>
	);
}
