"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";
import * as React from "react";
import type { LandPalette } from "./card-deck-landscapes";
import "./card-deck-carousel.css";

export type { LandPalette } from "./card-deck-landscapes";
export type Slide = {
	id?: string;
	image?: string;
	title?: string;
	caption?: string;
	alt?: string;
	palette?: LandPalette;
	seed?: number;
};
export type CardDeckCarouselProps = {
	slides?: Slide[];
	height?: number | string;
	cardWidth?: string;
	aspect?: string;
	scatter?: number;
	autoplay?: number;
	background?: string;
	ink?: string;
	onChange?: (index: number) => void;
	className?: string;
	style?: React.CSSProperties;
	ariaLabel?: string;
	/** Controlled selection for synchronization with lists and incoming data. */
	activeIndex?: number;
	disabled?: boolean;
	loop?: boolean;
	autoHeight?: boolean;
	showCaption?: boolean;
	navigationEnd?: React.ReactNode;
	renderSlide?: (
		slide: Slide,
		index: number,
		active: boolean,
	) => React.ReactNode;
};
export function wrap(i: number, n: number) {
	return n ? ((i % n) + n) % n : 0;
}
export function deckPose(depth: number, tilt: number, reduce = false) {
	const d = Math.min(depth, 3);
	return {
		y: d ? -d * 16 : 0,
		scale: 1 - d * 0.055,
		rot: depth === 0 || reduce ? 0 : tilt,
		opacity: depth > 3 ? 0 : 1,
		shade: 1 - d * 0.07,
	};
}
export function tiltFor(i: number, max: number) {
	const u = (((i + 1) * 2654435761) >>> 0) / 4294967296;
	return (u * 2 - 1) * max;
}
export function isThrow(dx: number, vx: number, w: number) {
	return Math.abs(dx) > w * 0.28 || (Math.abs(vx) > 0.55 && Math.abs(dx) > 24);
}
export function pad2(n: number) {
	return n < 10 ? `0${n}` : String(n);
}
const DEFAULT_SLIDES: Slide[] = [
	{
		title: "First Light",
		caption: "Haze lifting off the eastern ridges.",
		palette: "dawn",
		seed: 3,
	},
	{
		title: "High Pass",
		caption: "Cold air, clear to the far range.",
		palette: "alpine",
		seed: 8,
	},
	{
		title: "Ember Hour",
		caption: "The last of the sun on the valley floor.",
		palette: "dusk",
		seed: 14,
	},
	{
		title: "Still Valley",
		caption: "Morning mist that never quite lifts.",
		palette: "mist",
		seed: 21,
	},
	{
		title: "Rose Ridge",
		caption: "Five ridges, one long exhale.",
		palette: "dawn",
		seed: 34,
	},
	{
		title: "Blue Hour",
		caption: "Pines going dark against the snow.",
		palette: "alpine",
		seed: 55,
	},
];
type Override = {
	key: string;
	x: number;
	y: number;
	r: number;
	mode: "drag" | "fly" | "snap";
};
function useReducedMotion() {
	const [reduce, setReduce] = React.useState(
		() =>
			typeof window !== "undefined" &&
			window.matchMedia("(prefers-reduced-motion: reduce)").matches,
	);
	React.useEffect(() => {
		const m = window.matchMedia("(prefers-reduced-motion: reduce)");
		const change = () => setReduce(m.matches);
		m.addEventListener("change", change);
		return () => m.removeEventListener("change", change);
	}, []);
	return reduce;
}
export default function CardDeckCarousel({
	slides = DEFAULT_SLIDES,
	height = "100svh",
	cardWidth = "min(78vw, 440px)",
	aspect = "4 / 5",
	scatter = 6,
	autoplay = 4200,
	background = "var(--color-background, #efece6)",
	ink = "var(--color-foreground, #161513)",
	onChange,
	className,
	style,
	ariaLabel = "Carrossel de imagens",
	activeIndex,
	disabled = false,
	loop = true,
	autoHeight = false,
	showCaption = true,
	navigationEnd,
	renderSlide,
}: CardDeckCarouselProps) {
	const n = slides.length;
	const [internal, setInternal] = React.useState(0);
	const top = n ? Math.max(0, Math.min(activeIndex ?? internal, n - 1)) : 0;
	const [over, setOver] = React.useState<Override | null>(null);
	const [gestureMotion, setGestureMotion] = React.useState(false);
	const [deckHeight, setDeckHeight] = React.useState<number>();
	const [painted, setPainted] = React.useState<Record<string, string>>({});
	const rootRef = React.useRef<HTMLDivElement>(null),
		deckRef = React.useRef<HTMLDivElement>(null);
	const activeRef = React.useRef<HTMLDivElement>(null);
	const busy = React.useRef(false),
		lastTouch = React.useRef(0),
		timer = React.useRef<ReturnType<typeof setTimeout> | null>(null),
		frames = React.useRef<number[]>([]);
	const drag = React.useRef<{
		id: number;
		x: number;
		y: number;
		lx: number;
		lt: number;
		vx: number;
	} | null>(null);
	const clickSuppressed = React.useRef(false);
	const callback = React.useRef(onChange);
	callback.current = onChange;
	const reduce = useReducedMotion();
	const slideIndexes = React.useMemo(
		() =>
			new Map(slides.map((slide, index) => [slide.id ?? String(index), index])),
		[slides],
	);
	const keyFor = (index: number) => slides[index]?.id ?? String(index);
	const keys = React.useMemo(
		() => slides.map((slide, index) => slide.id ?? String(index)).join("|"),
		[slides],
	);
	const paintingKey = React.useMemo(
		() =>
			renderSlide
				? ""
				: slides
						.map((s, i) =>
							s.image ? "" : `${s.palette ?? "dawn"}:${s.seed ?? i + 1}`,
						)
						.join("|"),
		[slides, renderSlide],
	);

	React.useEffect(() => {
		if (!paintingKey) return;
		let alive = true;
		void import("./card-deck-landscapes").then(({ paintLandscape }) => {
			if (!alive) return;
			const images: Record<string, string> = {};
			for (const key of new Set(paintingKey.split("|").filter(Boolean))) {
				const [palette, seed] = key.split(":");
				images[key] = paintLandscape(Number(seed), palette as LandPalette);
			}
			setPainted(images);
		});
		return () => {
			alive = false;
		};
	}, [paintingKey]);

	const cancel = React.useCallback(() => {
		if (timer.current) clearTimeout(timer.current);
		timer.current = null;
		for (const id of frames.current) cancelAnimationFrame(id);
		frames.current = [];
		drag.current = null;
		busy.current = false;
		setOver(null);
	}, []);
	// biome-ignore lint/correctness/useExhaustiveDependencies: cancel in-flight gestures when controlled selection, identities, availability or motion preference change.
	React.useEffect(() => {
		cancel();
		return cancel;
	}, [cancel, keys, top, disabled, reduce]);
	React.useEffect(() => {
		window.addEventListener("blur", cancel);
		window.addEventListener("scroll", cancel, true);
		document.addEventListener("visibilitychange", cancel);
		return () => {
			window.removeEventListener("blur", cancel);
			window.removeEventListener("scroll", cancel, true);
			document.removeEventListener("visibilitychange", cancel);
		};
	}, [cancel]);
	// biome-ignore lint/correctness/useExhaustiveDependencies: the active DOM node changes when selection or slide identities change.
	React.useLayoutEffect(() => {
		if (!autoHeight || !activeRef.current) return;
		const node = activeRef.current;
		// offsetHeight ignores the transform applied during a throw.
		const measure = () => setDeckHeight(node.offsetHeight);
		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(node);
		return () => observer.disconnect();
	}, [autoHeight, top, keys]);
	function select(index: number) {
		if (activeIndex === undefined) setInternal(index);
		callback.current?.(index);
	}
	function move(direction: 1 | -1, fromX = 0, fromY = 0, fromGesture = false) {
		lastTouch.current = performance.now();
		if (disabled || busy.current || n < 2) return;
		const target = loop ? wrap(top + direction, n) : top + direction;
		if (target < 0 || target >= n) return;
		busy.current = true;
		setGestureMotion(fromGesture);
		const w = deckRef.current?.offsetWidth ?? 400;
		if (reduce) {
			setOver({ key: keyFor(top), x: 0, y: 0, r: 0, mode: "fly" });
			timer.current = setTimeout(() => {
				select(target);
				busy.current = false;
				setOver(null);
			}, 80);
			return;
		}
		if (direction === 1) {
			const sx = fromX < 0 ? -1 : 1;
			setOver({
				key: keyFor(top),
				x: fromX + sx * w * 1.25,
				y: fromY - 40,
				r: sx * 16,
				mode: "fly",
			});
			timer.current = setTimeout(
				() => {
					select(target);
					setOver(null);
					busy.current = false;
				},
				fromGesture ? 220 : 430,
			);
		} else {
			const key = keyFor(target);
			setOver({ key, x: -w * 1.25, y: -40, r: -16, mode: "snap" });
			frames.current.push(
				requestAnimationFrame(() => {
					frames.current.push(
						requestAnimationFrame(() => {
							setOver({ key, x: 0, y: 0, r: 0, mode: "fly" });
							timer.current = setTimeout(() => {
								select(target);
								setOver(null);
								busy.current = false;
							}, 450);
						}),
					);
				}),
			);
		}
	}
	const moveRef = React.useRef(move);
	moveRef.current = move;
	React.useEffect(() => {
		if (!autoplay || n < 2 || disabled || reduce) return;
		let seen = false;
		const node = rootRef.current;
		const observer = new IntersectionObserver(([e]) => {
			seen = e.isIntersecting;
		});
		if (node) observer.observe(node);
		const id = setInterval(() => {
			if (
				!seen ||
				document.hidden ||
				node?.matches(":hover") ||
				node?.contains(document.activeElement) ||
				drag.current ||
				performance.now() - lastTouch.current < autoplay
			)
				return;
			moveRef.current(1);
		}, autoplay);
		return () => {
			clearInterval(id);
			observer.disconnect();
		};
	}, [autoplay, n, disabled, reduce]);
	function down(e: React.PointerEvent) {
		lastTouch.current = performance.now();
		clickSuppressed.current = false;
		if (
			disabled ||
			busy.current ||
			n < 2 ||
			!e.isPrimary ||
			e.button !== 0 ||
			(e.target as Element).closest(
				"button,a,input,select,textarea,summary,[data-deck-no-drag]",
			)
		)
			return;
		setGestureMotion(true);
		e.currentTarget.setPointerCapture(e.pointerId);
		drag.current = {
			id: e.pointerId,
			x: e.clientX,
			y: e.clientY,
			lx: e.clientX,
			lt: e.timeStamp,
			vx: 0,
		};
	}
	function motion(e: React.PointerEvent) {
		const d = drag.current;
		if (!d || d.id !== e.pointerId) return;
		const dx = e.clientX - d.x,
			dy = e.clientY - d.y;
		if (Math.abs(dy) > 16 && Math.abs(dy) > Math.abs(dx)) {
			cancel();
			return;
		}
		const dt = Math.max(1, e.timeStamp - d.lt);
		d.vx = 0.8 * ((e.clientX - d.lx) / dt) + 0.2 * d.vx;
		d.lx = e.clientX;
		d.lt = e.timeStamp;
		if (Math.abs(dx) > 6) clickSuppressed.current = true;
		setOver({
			key: keyFor(top),
			x: dx,
			y: dy,
			r: reduce ? 0 : dx * 0.05,
			mode: "drag",
		});
	}
	function up(e: React.PointerEvent) {
		const d = drag.current;
		drag.current = null;
		if (!d || d.id !== e.pointerId) return;
		lastTouch.current = performance.now();
		const dx = e.clientX - d.x,
			dy = e.clientY - d.y;
		const vx = e.timeStamp - d.lt > 100 ? 0 : d.vx;
		if (isThrow(dx, vx, deckRef.current?.offsetWidth ?? 400))
			move(1, dx, dy, true);
		else setOver(null);
	}
	const active = slides[top];
	const visibleIndexes = Array.from({ length: Math.min(n, 4) }, (_, depth) =>
		wrap(top + depth, n),
	);
	const overrideIndex = over ? (slideIndexes.get(over.key) ?? -1) : -1;
	if (overrideIndex >= 0 && !visibleIndexes.includes(overrideIndex))
		visibleIndexes.push(overrideIndex);
	const labels = renderSlide
		? { previous: "Contato anterior", next: "Próximo contato" }
		: { previous: "Imagem anterior", next: "Próxima imagem" };
	return (
		<section
			ref={rootRef}
			className={[
				"cd-root relative w-full flex flex-col items-center justify-center gap-[clamp(28px,_5vh,_52px)] overflow-clip bg-(--cd-bg) text-(--cd-ink) outline-none pt-16 px-4 pb-6 box-border focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-(--cd-ink) focus-visible:outline-offset-4",
				className,
			]
				.filter(Boolean)
				.join(" ")}
			style={
				{
					height,
					"--cd-h": typeof height === "number" ? `${height}px` : height,
					"--cd-w": cardWidth,
					"--cd-aspect": aspect,
					"--cd-ar": aspect,
					"--cd-settle": gestureMotion ? ".28s" : ".6s",
					"--cd-throw": gestureMotion ? ".22s" : ".45s",
					"--cd-bg": background,
					"--cd-ink": ink,
					...style,
				} as React.CSSProperties
			}
			aria-roledescription="carrossel"
			aria-label={ariaLabel}
			tabIndex={n > 1 ? 0 : undefined}
			onKeyDown={(e) => {
				if (
					(e.target as Element).closest(
						"button,a,input,select,textarea,summary",
					)
				)
					return;
				if (e.key === "ArrowRight") {
					e.preventDefault();
					move(1);
				} else if (e.key === "ArrowLeft") {
					e.preventDefault();
					move(-1);
				}
			}}
		>
			<div
				ref={deckRef}
				className={
					"cd-deck relative w-(--cd-w) max-w-full aspect-[var(--cd-aspect)] touch-pan-y [&[data-content]]:aspect-[auto] [&[data-content]]:transition-[height] [&[data-content]]:duration-240 [&[data-content]]:ease-[cubic-bezier(0.2,_0.8,_0.2,_1)] [&[data-content]_.cd-card]:bottom-auto [&[data-content]_.cd-card]:h-auto motion-reduce:[&[data-content]]:transition-none [&:not([data-content])]:max-h-[calc(var(--cd-h)_*_0.62)] [&:not([data-content])]:max-w-[min(100%,_calc(var(--cd-h)_*_0.62_*_var(--cd-ar)))]"
				}
				data-content={autoHeight || undefined}
				style={autoHeight ? { height: deckHeight } : undefined}
			>
				{visibleIndexes.map((i) => {
					const slide = slides[i];
					const depth = wrap(i - top, n),
						p = deckPose(depth, tiltFor(i, scatter), reduce),
						o = over?.key === keyFor(i) ? over : null,
						isTop = depth === 0;
					if (depth > 3 && !o) return null;
					const transform = o
						? `translate(${o.x}px,${o.y}px) rotate(${o.r}deg)`
						: `translateY(${p.y}px) scale(${p.scale}) rotate(${p.rot.toFixed(2)}deg)`;
					const src =
						slide.image ??
						painted[`${slide.palette ?? "dawn"}:${slide.seed ?? i + 1}`];
					return (
						<div
							key={slide.id ?? i}
							ref={isTop ? activeRef : undefined}
							className={
								'cd-card absolute inset-0 rounded-[18px] overflow-hidden bg-[#d9d5cc] shadow-[0_1px_2px_#0001,_0_30px_60px_-30px_#0007] [&[data-top="1"]]:cursor-grab [&[data-drag="1"]]:cursor-grabbing [&[data-drag="1"]]:transition-none [&[data-snap="1"]]:transition-none [&_img]:absolute [&_img]:inset-0 [&_img]:w-full [&_img]:h-full [&_img]:max-w-none [&_img]:object-cover [&_img]:block [&_img]:pointer-events-none [&_img]:select-none motion-reduce:transition-[opacity] motion-reduce:duration-80 motion-reduce:ease-[ease] motion-reduce:[&[data-fly="1"]]:transition-[opacity] motion-reduce:[&[data-fly="1"]]:duration-80 motion-reduce:[&[data-fly="1"]]:ease-[ease] [&[data-drag="1"]]:select-none'
							}
							data-top={isTop ? "1" : "0"}
							data-drag={o?.mode === "drag" ? "1" : "0"}
							data-fly={o?.mode === "fly" ? "1" : "0"}
							data-snap={o?.mode === "snap" ? "1" : "0"}
							style={{
								transform,
								zIndex: o ? n + 1 : n - depth,
								opacity: o ? 1 : p.opacity,
								filter: o || isTop ? "none" : `brightness(${p.shade})`,
							}}
							aria-hidden={!isTop || undefined}
							inert={!isTop || (!!over && over.mode !== "drag") || undefined}
							onTransitionEnd={(event) => {
								if (
									event.target === event.currentTarget &&
									event.propertyName === "transform" &&
									isTop &&
									!over
								)
									setGestureMotion(false);
							}}
							onDragStart={(event) => event.preventDefault()}
							onPointerDown={isTop ? down : undefined}
							onPointerMove={isTop ? motion : undefined}
							onPointerUp={isTop ? up : undefined}
							onPointerCancel={isTop ? cancel : undefined}
							onLostPointerCapture={
								isTop
									? () => {
											if (drag.current) cancel();
										}
									: undefined
							}
							onClickCapture={(e) => {
								if (clickSuppressed.current) {
									e.preventDefault();
									e.stopPropagation();
									clickSuppressed.current = false;
								}
							}}
						>
							{renderSlide ? (
								renderSlide(slide, i, isTop)
							) : src ? (
								<img
									src={src}
									alt={isTop ? slide.alt || slide.title || "" : ""}
									draggable={false}
								/>
							) : null}
						</div>
					);
				})}
			</div>
			<div
				className={
					"cd-meta flex items-center gap-[clamp(16px,_3vw,_32px)] w-[min(var(--cd-w),_100%)] max-w-140"
				}
			>
				<button
					type="button"
					className={
						"cd-btn appearance-none border border-solid border-(--cd-line) bg-transparent text-inherit w-11 h-11 rounded-full grid place-items-center cursor-pointer flex-none transition-[background,color] duration-200 ease-[ease] disabled:opacity-30 disabled:cursor-default [&:active:not(:disabled)]:transform-[scale(0.97)] [&_svg]:stroke-current [&_svg]:stroke-[1.4] [&_svg]:fill-[none] [&_svg]:pointer-events-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-(--cd-ink) focus-visible:outline-offset-3"
					}
					aria-label={labels.previous}
					disabled={disabled || n < 2 || (!loop && top === 0)}
					onClick={() => move(-1)}
				>
					<ArrowLeft size={16} />
				</button>
				{showCaption && (
					<div
						className={
							"cd-cap flex-1 min-w-0 overflow-hidden pb-[0.2em] [&_>_*]:block [&_>_*]:animate-[cd-in_0.6s_cubic-bezier(0.2,_0.8,_0.2,_1)_both] motion-reduce:[&_>_*]:animate-none"
						}
						key={active?.id ?? top}
						aria-hidden="true"
					>
						{active?.title && (
							<span
								className={
									"cd-title font-medium text-size-[clamp(18px,_2.2vw,_24px)] leading-[1.15] font-[family-name:ui-serif,_Georgia,_serif] tracking-[-0.01em] whitespace-nowrap overflow-hidden text-ellipsis"
								}
							>
								{active.title}
							</span>
						)}
						{active?.caption && (
							<span
								className={
									"cd-sub mt-1 font-normal text-size-label leading-[1.4] font-[family-name:system-ui,_sans-serif] text-(--cd-muted)"
								}
							>
								{active.caption}
							</span>
						)}
					</div>
				)}
				<span
					className={
						"cd-count font-medium text-size-xs leading-none font-[family-name:ui-monospace,_monospace] tracking-[0.14em] text-(--cd-muted) [&_b]:text-(--cd-ink) [&_b]:font-medium"
					}
					aria-hidden="true"
				>
					<b>{n ? pad2(top + 1) : "00"}</b> / {pad2(n)}
				</span>
				<button
					type="button"
					className={
						"cd-btn appearance-none border border-solid border-(--cd-line) bg-transparent text-inherit w-11 h-11 rounded-full grid place-items-center cursor-pointer flex-none transition-[background,color] duration-200 ease-[ease] disabled:opacity-30 disabled:cursor-default [&:active:not(:disabled)]:transform-[scale(0.97)] [&_svg]:stroke-current [&_svg]:stroke-[1.4] [&_svg]:fill-[none] [&_svg]:pointer-events-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-(--cd-ink) focus-visible:outline-offset-3"
					}
					aria-label={labels.next}
					disabled={disabled || n < 2 || (!loop && top === n - 1)}
					onClick={() => move(1)}
				>
					<ArrowRight size={16} />
				</button>
				{navigationEnd}
			</div>
			<output
				className={
					"cd-sr absolute w-0.25 h-0.25 overflow-hidden whitespace-nowrap"
				}
				aria-live="polite"
			>
				{n
					? `Cartão ${top + 1} de ${n}${active?.title ? `: ${active.title}` : ""}`
					: "Nenhum cartão"}
			</output>
		</section>
	);
}
