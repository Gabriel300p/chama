import { cn } from "../../cn";

("use client");

import { ArrowRight, Check, LoaderCircle, X } from "lucide-react";
import { Dialog } from "radix-ui";
import * as React from "react";
import "./swipe-to-confirm.css";

export type SwipeState = "idle" | "loading" | "done" | "error";
export type SwipeToConfirmProps = {
	label?: string;
	mode?: "confirm" | "trigger";
	doneLabel?: string;
	errorLabel?: string;
	color?: string;
	threshold?: number;
	onConfirm?: () => Promise<unknown> | unknown;
	onDone?: () => void;
	resetAfter?: number;
	disabled?: boolean;
	icon?: React.ReactNode;
	className?: string;
	/** Accessible instruction may include more context than the visible label. */
	ariaLabel?: string;
};
const REDUCED = "(prefers-reduced-motion: reduce)";
function subscribeMotion(change: () => void) {
	const query = window.matchMedia(REDUCED);
	query.addEventListener("change", change);
	return () => query.removeEventListener("change", change);
}
const motionSnapshot = () => window.matchMedia(REDUCED).matches;
const serverSnapshot = () => false;
const buzz = (pattern: number | number[]) => {
	try {
		navigator.vibrate?.(pattern);
	} catch {
		/* Unsupported by some browsers. */
	}
};

/** Adapted from the supplied SwipeToConfirm; domain operations remain with its caller. */
export function SwipeToConfirm({
	label = "Slide to confirm",
	mode = "confirm",
	doneLabel = "Done",
	errorLabel = "Something went wrong",
	color,
	threshold = 0.85,
	onConfirm,
	onDone,
	resetAfter = 0,
	disabled = false,
	icon,
	className = "",
	ariaLabel,
}: SwipeToConfirmProps) {
	const [state, setState] = React.useState<SwipeState>("idle"),
		[error, setError] = React.useState(""),
		[armed, setArmed] = React.useState(false),
		[dragging, setDragging] = React.useState(false);
	const reduced = React.useSyncExternalStore(
		subscribeMotion,
		motionSnapshot,
		serverSnapshot,
	);
	const track = React.useRef<HTMLDivElement>(null),
		knob = React.useRef<HTMLDivElement>(null),
		fill = React.useRef<HTMLDivElement>(null),
		text = React.useRef<HTMLDivElement>(null);
	const live = React.useRef(false),
		locked = React.useRef(false),
		run = React.useRef(0),
		dragged = React.useRef(false);
	const currentState = React.useRef(state);
	currentState.current = state;
	const callbacks = React.useRef({ onConfirm, onDone });
	callbacks.current = { onConfirm, onDone };
	const frames = React.useRef(0),
		timers = React.useRef(new Set<ReturnType<typeof setTimeout>>());
	const position = React.useRef({
		x: 0,
		v: 0,
		max: 0,
		start: 0,
		base: 0,
		drag: false,
		pointer: 0,
		tick: 0,
		viewportWidth: 0,
		viewportHeight: 0,
	});
	const paint = React.useCallback(() => {
		const s = position.current,
			p = s.max > 0 ? Math.max(0, Math.min(1, s.x / s.max)) : 0;
		if (knob.current) {
			knob.current.style.transform = `translateX(${s.x}px)`;
			knob.current.setAttribute("aria-valuenow", String(Math.round(p * 100)));
			knob.current.setAttribute("aria-valuetext", `${Math.round(p * 100)} %`);
		}
		if (fill.current) {
			fill.current.style.width = `${Math.max(64, s.x + 64)}px`;
			fill.current.style.opacity = String(0.22 + p * 0.33);
		}
		text.current?.style.setProperty(
			"--stc-fade",
			String(Math.max(0, 1 - p * 1.8)),
		);
	}, []);
	const clearTimers = React.useCallback(() => {
		for (const id of timers.current) clearTimeout(id);
		timers.current.clear();
	}, []);
	const animateTo = React.useCallback(
		(target: number) => {
			cancelAnimationFrame(frames.current);
			if (reduced) {
				position.current.x = target;
				position.current.v = 0;
				paint();
				return;
			}
			const step = () => {
				if (!live.current) return;
				const s = position.current;
				s.v = (s.v + (target - s.x) * 0.18) * 0.62;
				s.x += s.v;
				if (Math.abs(target - s.x) < 0.3 && Math.abs(s.v) < 0.3) {
					s.x = target;
					s.v = 0;
					paint();
					return;
				}
				paint();
				frames.current = requestAnimationFrame(step);
			};
			frames.current = requestAnimationFrame(step);
		},
		[paint, reduced],
	);
	const cancelDrag = React.useCallback(() => {
		if (locked.current) return;
		position.current.drag = false;
		dragged.current = true;
		setDragging(false);
		setArmed(false);
		animateTo(0);
	}, [animateTo]);
	const measure = React.useCallback(() => {
		position.current.max = Math.max(
			0,
			(track.current?.clientWidth ?? 0) - (knob.current?.offsetWidth ?? 56) - 8,
		);
	}, []);
	function later(fn: () => void, delay: number) {
		const id = setTimeout(() => {
			timers.current.delete(id);
			if (live.current) fn();
		}, delay);
		timers.current.add(id);
	}
	function reset() {
		run.current++;
		locked.current = false;
		clearTimers();
		cancelAnimationFrame(frames.current);
		position.current.x = 0;
		position.current.v = 0;
		position.current.drag = false;
		setState("idle");
		setError("");
		setArmed(false);
		setDragging(false);
		paint();
	}
	React.useEffect(() => {
		live.current = true;
		return () => {
			live.current = false;
			run.current++;
			clearTimers();
			cancelAnimationFrame(frames.current);
		};
	}, [clearTimers]);
	React.useEffect(() => {
		const observer = new ResizeObserver(() => {
			measure();
			const s = position.current;
			if (s.drag) {
				s.drag = false;
				dragged.current = true;
				setDragging(false);
				setArmed(false);
			}
			cancelAnimationFrame(frames.current);
			s.v = 0;
			s.x = locked.current ? s.max : 0;
			paint();
		});
		if (track.current) observer.observe(track.current);
		return () => observer.disconnect();
	}, [measure, paint]);
	React.useEffect(() => {
		window.addEventListener("blur", cancelDrag);
		window.addEventListener("resize", cancelDrag);
		window.addEventListener("scroll", cancelDrag, true);
		document.addEventListener("visibilitychange", cancelDrag);
		return () => {
			window.removeEventListener("blur", cancelDrag);
			window.removeEventListener("resize", cancelDrag);
			window.removeEventListener("scroll", cancelDrag, true);
			document.removeEventListener("visibilitychange", cancelDrag);
		};
	}, [cancelDrag]);
	React.useEffect(() => {
		if (disabled) cancelDrag();
	}, [disabled, cancelDrag]);
	React.useEffect(() => {
		if (reduced) {
			cancelAnimationFrame(frames.current);
			position.current.x = locked.current ? position.current.max : 0;
			position.current.v = 0;
			paint();
		}
	}, [reduced, paint]);
	async function confirm() {
		if (disabled || locked.current || !live.current) return;
		if (mode === "trigger") {
			reset();
			await callbacks.current.onConfirm?.();
			return;
		}
		locked.current = true;
		const token = ++run.current;
		clearTimers();
		position.current.drag = false;
		setDragging(false);
		setArmed(false);
		setError("");
		setState("loading");
		animateTo(position.current.max);
		buzz([10, 40, 10]);
		try {
			await callbacks.current.onConfirm?.();
		} catch (cause) {
			if (!live.current || run.current !== token) return;
			locked.current = false;
			setError(
				cause instanceof Error && cause.message ? cause.message : errorLabel,
			);
			setState("error");
			buzz([30, 60, 30]);
			if (!reduced)
				track.current?.animate(
					[0, -5, 4, -2, 0].map((x) => ({ transform: `translateX(${x}px)` })),
					{ duration: 280, easing: "ease-out" },
				);
			later(() => animateTo(0), reduced ? 0 : 280);
			return;
		}
		if (!live.current || run.current !== token) return;
		setState("done");
		buzz(30);
		callbacks.current.onDone?.();
		if (resetAfter > 0) later(reset, resetAfter);
	}
	const off = disabled || state === "loading" || state === "done";
	const prepare = (keepArmed = false) => {
		clearTimers();
		if (!keepArmed) setArmed(false);
		if (currentState.current === "error") {
			setState("idle");
			setError("");
		}
		cancelAnimationFrame(frames.current);
	};
	return (
		<div
			className={`stc-root w-full font-[family-name:var(--stc-font,_inherit)] [&[data-disabled]_.stc-track]:opacity-50 [&[data-state="done"]_.stc-track]:bg-[var(--stc-success,_#22c55e)] [&[data-state="done"]_.stc-success]:opacity-100 [&[data-state="done"]_.stc-success]:transform-none [&[data-state="done"]_.stc-knob]:opacity-0 [&[data-state="done"]_.stc-knob]:scale-[0.5] [&[data-state="done"]_.stc-fill-mask]:opacity-0 [&[data-state="error"]_.stc-fill-mask]:opacity-0 [&[data-state="done"]_.stc-label]:opacity-0 [&[data-state="loading"]_.stc-label]:opacity-0 [&[data-state="error"]_.stc-knob]:bg-(--stc-danger) [&[data-state="error"]_.stc-knob]:text-white [&[data-state="error"]_.stc-label]:pl-11 [&[data-state="error"]_.stc-label]:text-size-xs [&[data-state="error"]_.stc-label]:opacity-100 ${className}`}
			data-state={state}
			data-disabled={
				(disabled && state !== "loading" && state !== "done") || undefined
			}
			data-deck-no-drag=""
			style={
				{
					"--stc-tint":
						color ?? "var(--color-primary, var(--primary, #134e4a))",
					"--stc-default-knob-ink": color
						? "#fff"
						: "var(--color-primary-foreground, #fff)",
				} as React.CSSProperties
			}
		>
			<div
				ref={track}
				className={
					"stc-track relative h-16 select-none overflow-hidden rounded-full bg-[var(--stc-track,_var(--stc-muted))] touch-pan-y isolate [&[data-armed]_.stc-label]:text-size-xs [&[data-armed]_.stc-label]:pl-10 [&[data-dragging]_.stc-knob]:cursor-grabbing [&[data-dragging]_.stc-knob]:scale-[1.03] motion-reduce:duration-80 motion-reduce:[&[data-dragging]_.stc-knob]:scale-[1]"
				}
				data-dragging={dragging || undefined}
				data-armed={armed || undefined}
				aria-busy={state === "loading"}
			>
				<div
					className={
						"stc-fill-mask absolute inset-0 pointer-events-none transition-[opacity] duration-200 ease-[ease] motion-reduce:duration-80"
					}
					aria-hidden="true"
				>
					<div
						ref={fill}
						className={
							"stc-fill absolute inset-[0_auto_0_0] w-16 rounded-full bg-[var(--stc-fill,_var(--stc-tint))] opacity-22"
						}
					/>
				</div>
				<div
					ref={text}
					className={
						"stc-label absolute inset-0 grid place-items-center pointer-events-none opacity-[var(--stc-fade,_1)] text-size-[var(--stc-label-size,_17px)] font-semibold leading-[1.3] text-[var(--stc-label-color,_var(--stc-text))] transition-[opacity] duration-140 ease-[ease] motion-reduce:duration-80"
					}
					aria-hidden="true"
				>
					{state === "error"
						? "Deslize para tentar novamente"
						: armed
							? "Toque novamente para confirmar"
							: label}
				</div>
				<div
					className={
						"stc-success absolute inset-0 flex items-center justify-center gap-2 text-size-[var(--stc-label-size,_17px)] font-[650] text-[var(--stc-success-ink,_#052e16)] opacity-0 transform-[scale(0.96)] pointer-events-none [&_.stc-check]:w-5.5 [&_.stc-check]:h-5.5 [&_.stc-check]:stroke-[var(--stc-success-icon,_currentColor)] [&_.stc-check]:fill-[none] [&_.stc-check]:stroke-[3] [&_.stc-check]:[stroke-linecap:round] [&_.stc-check]:[stroke-linejoin:round] [&_.stc-check]:animate-[stc-draw_350ms_cubic-bezier(0.2,_0.9,_0.25,_1)_60ms_both] motion-reduce:duration-80 motion-reduce:transform-none motion-reduce:[&_.stc-check]:animate-none"
					}
					aria-hidden="true"
				>
					{state === "done" && (
						<>
							<Check size={22} className="stc-check" />
							{doneLabel}
						</>
					)}
				</div>
				<div
					ref={knob}
					role="slider"
					tabIndex={off ? -1 : 0}
					aria-label={ariaLabel ?? label}
					aria-valuemin={0}
					aria-valuemax={100}
					aria-valuenow={0}
					aria-disabled={off}
					className={
						'stc-knob absolute left-1 top-1 w-14 h-14 grid place-items-center rounded-full outline-none bg-(--stc-tint) text-[var(--stc-knob-ink,_var(--stc-default-knob-ink,_#fff))] shadow-[0_4px_14px_color-mix(in_srgb,_var(--stc-tint)_35%,_transparent)] cursor-grab touch-none z-2 [&[aria-disabled="true"]]:cursor-default focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-[var(--stc-focus,_var(--stc-tint))] focus-visible:outline-offset-3 [&_svg]:w-6.5 [&_svg]:h-6.5 [&_svg]:stroke-current [&_svg]:fill-[none] [&_svg]:stroke-[2.6] [&_svg]:pointer-events-none motion-reduce:duration-80'
					}
					onPointerDown={(e) => {
						if (off || e.button !== 0 || !e.isPrimary) return;
						prepare(true);
						measure();
						const s = position.current;
						dragged.current = false;
						s.drag = true;
						s.pointer = e.pointerId;
						s.start = e.clientX;
						s.base = s.x;
						s.tick = 0;
						s.v = 0;
						s.viewportWidth = window.innerWidth;
						s.viewportHeight = window.innerHeight;
						setDragging(true);
						e.currentTarget.setPointerCapture(e.pointerId);
						buzz(8);
					}}
					onPointerMove={(e) => {
						const s = position.current;
						if (!s.drag || s.pointer !== e.pointerId) return;
						let x = s.base + e.clientX - s.start;
						if (x > s.max) x = s.max + (x - s.max) * 0.15;
						if (x < 0) x *= 0.2;
						s.x = x;
						dragged.current ||= Math.abs(e.clientX - s.start) > 6;
						if (dragged.current) setArmed(false);
						paint();
						const tick = s.max
							? Math.floor(Math.max(0, Math.min(1, x / s.max)) * 5)
							: 0;
						if (tick !== s.tick) {
							s.tick = tick;
							buzz(4);
						}
					}}
					onPointerUp={(e) => {
						const s = position.current;
						if (!s.drag || s.pointer !== e.pointerId) return;
						const previousMax = s.max;
						measure();
						if (
							s.viewportWidth !== window.innerWidth ||
							s.viewportHeight !== window.innerHeight ||
							previousMax !== s.max
						) {
							cancelDrag();
							return;
						}
						s.drag = false;
						setDragging(false);
						if (
							s.max > 0 &&
							dragged.current &&
							s.x >= s.max * Math.max(0, Math.min(1, threshold))
						)
							void confirm();
						else animateTo(0);
					}}
					onPointerCancel={cancelDrag}
					onLostPointerCapture={() => {
						if (position.current.drag) cancelDrag();
					}}
					onBlur={cancelDrag}
					onClick={() => {
						if (off) return;
						if (dragged.current) {
							dragged.current = false;
							return;
						}
						if (armed) void confirm();
						else setArmed(true);
					}}
					onKeyDown={(e) => {
						if (off) return;
						if (
							["Enter", " ", "ArrowLeft", "ArrowRight", "Home", "End"].includes(
								e.key,
							)
						) {
							e.preventDefault();
							e.stopPropagation();
							if (e.repeat && (e.key === "Enter" || e.key === " ")) return;
							measure();
							if (e.key === "Enter" || e.key === " ") void confirm();
							else {
								prepare();
								const s = position.current;
								s.x =
									e.key === "Home"
										? 0
										: e.key === "End"
											? s.max
											: Math.max(
													0,
													Math.min(
														s.max,
														s.x +
															(e.key === "ArrowRight" ? 1 : -1) * s.max * 0.1,
													),
												);
								paint();
							}
						}
					}}
					onContextMenu={(e) => e.preventDefault()}
				>
					<span
						className={"stc-glyph relative grid place-items-center w-6.5 h-6.5"}
					>
						{state === "loading" ? (
							<LoaderCircle
								size={26}
								className={
									"stc-spinner animate-[stc-spin_0.8s_linear_infinite]"
								}
							/>
						) : (
							(icon ?? <ArrowRight size={26} />)
						)}
					</span>
				</div>
			</div>
			<output
				className={
					"stc-sr absolute w-0.25 h-0.25 overflow-hidden whitespace-nowrap"
				}
				aria-live="polite"
			>
				{state === "loading"
					? "Confirmando…"
					: state === "done"
						? doneLabel
						: armed
							? "Toque novamente para confirmar"
							: ""}
			</output>
			{error && (
				<p
					className={
						"stc-error text-size-label leading-[1.55] text-[var(--stc-error-ink,_var(--stc-danger))] mt-2.5 mx-1 mb-0 wrap-anywhere"
					}
					role="alert"
				>
					{error}
				</p>
			)}
		</div>
	);
}

export type ConfirmRow = { label: string; value: React.ReactNode };
export type ConfirmPanelProps = {
	title: string;
	caption?: React.ReactNode;
	party?: { name: string; detail?: string; avatar?: React.ReactNode };
	amount?: {
		value: string;
		token?: { symbol: string; icon?: React.ReactNode };
		fiat?: string;
	};
	hero?: React.ReactNode;
	rows?: ConfirmRow[];
	swipe?: SwipeToConfirmProps;
	presentation?: "auto" | "card" | "sheet";
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	sheetContainer?: "viewport" | "parent";
	closeAfter?: number;
	className?: string;
};
function useIsPhone() {
	const [phone, setPhone] = React.useState(
		() =>
			typeof window !== "undefined" &&
			window.matchMedia("(max-width: 640px)").matches,
	);
	React.useEffect(() => {
		const q = window.matchMedia("(max-width: 640px)");
		const change = () => setPhone(q.matches);
		q.addEventListener("change", change);
		return () => q.removeEventListener("change", change);
	}, []);
	return phone;
}
function PanelBody({
	p,
	inSheet,
	onClose,
	busy,
}: {
	p: ConfirmPanelProps;
	inSheet: boolean;
	onClose?: () => void;
	busy: boolean;
}) {
	const heading = (
		<h2
			className={cn(
				"themed:font-brand-heading themed:font-display",
				"stc-panel-title text-size-xl font-bold leading-[1.3] m-0",
			)}
		>
			{p.title}
		</h2>
	);
	return (
		<>
			<header
				className={"stc-panel-header flex justify-between items-start gap-4"}
			>
				<div>
					{inSheet ? <Dialog.Title asChild>{heading}</Dialog.Title> : heading}
					{p.caption && (
						<p
							className={
								"stc-panel-caption text-[var(--color-muted-foreground,_var(--muted-foreground,_#666))] text-size-label mt-1 mx-0 mb-0"
							}
						>
							{p.caption}
						</p>
					)}
				</div>
				{inSheet && (
					<button
						type="button"
						className={
							"stc-close grid place-items-center border-0 rounded-full bg-[var(--color-muted,_var(--secondary,_#eee))] text-inherit w-11 h-11 shrink-0 cursor-pointer [&_svg]:w-4 [&_svg]:h-4 [&_svg]:stroke-current [&_svg]:fill-[none]"
						}
						disabled={busy}
						onClick={onClose}
						aria-label="Fechar"
					>
						<X size={16} />
					</button>
				)}
			</header>
			{p.party && (
				<div
					className={
						"stc-party flex gap-3 items-center mt-5 [&_>_div]:min-w-0 [&_strong]:block [&_strong]:text-size-[17px] [&_strong]:font-[650] [&_strong]:wrap-anywhere [&_p]:text-size-label [&_p]:text-[var(--color-muted-foreground,_var(--muted-foreground,_#666))] [&_p]:mt-0.75 [&_p]:mx-0 [&_p]:mb-0"
					}
				>
					<span
						className={
							"stc-avatar w-11 h-11 rounded-full grid place-items-center shrink-0 overflow-hidden bg-[var(--color-muted,_var(--secondary,_#eee))] font-semibold"
						}
					>
						{p.party.avatar ?? p.party.name.trim().charAt(0).toUpperCase()}
					</span>
					<div>
						<strong>{p.party.name}</strong>
						{p.party.detail && <p>{p.party.detail}</p>}
					</div>
				</div>
			)}
			{p.amount && (
				<div
					className={
						"stc-amount mt-6.5 mx-0 mb-1.5 text-center [&_>_div]:flex [&_>_div]:items-center [&_>_div]:justify-center [&_>_div]:gap-3 [&_strong]:text-size-[56px] [&_strong]:leading-none [&_strong]:font-bold [&_strong]:tracking-[-2px] [&_strong]:tabular-nums [&_>_p]:text-size-body [&_>_p]:text-[var(--color-muted-foreground,_var(--muted-foreground,_#666))] [&_>_p]:mt-1.5"
					}
				>
					<div>
						<strong>{p.amount.value}</strong>
						{p.amount.token && (
							<span
								className={
									"stc-token inline-flex items-center gap-1.5 pt-1.25 pr-3 pb-1.25 pl-1.25 rounded-[30px] bg-[var(--color-muted,_var(--secondary,_#eee))] font-[650] text-size-[17px] [&_>_span]:grid [&_>_span]:place-items-center [&_>_span]:w-6 [&_>_span]:h-6"
								}
							>
								{p.amount.token.icon && <span>{p.amount.token.icon}</span>}
								{p.amount.token.symbol}
							</span>
						)}
					</div>
					{p.amount.fiat && <p>{p.amount.fiat}</p>}
				</div>
			)}
			{p.hero && <div className={"stc-panel-hero mt-5"}>{p.hero}</div>}
			{p.rows?.length ? (
				<dl
					className={
						"stc-rows bg-[var(--color-muted,_var(--secondary,_#eee))] rounded-[14px] mt-5 mx-0 mb-4.5 py-0.5 px-3.5 [&_>_div]:flex [&_>_div]:justify-between [&_>_div]:gap-4 [&_>_div]:py-2.75 [&_>_div]:px-0 [&_>_div]:text-size-body [&_>_div_+_div]:border-t [&_>_div_+_div]:[border-top-style:solid] [&_>_div_+_div]:border-t-[var(--color-border,_var(--border,_#ddd))] [&_dt]:text-[var(--color-muted-foreground,_var(--muted-foreground,_#666))] [&_dd]:m-0 [&_dd]:text-right [&_dd]:wrap-anywhere [&_dd]:tabular-nums"
					}
				>
					{p.rows.map((row) => (
						<div key={row.label}>
							<dt>{row.label}</dt>
							<dd>{row.value}</dd>
						</div>
					))}
				</dl>
			) : (
				<div className={"stc-panel-gap h-5"} />
			)}
		</>
	);
}
export function ConfirmPanel(props: ConfirmPanelProps) {
	const {
		presentation = "auto",
		open,
		onOpenChange,
		sheetContainer = "viewport",
		closeAfter = 1300,
		swipe,
		className = "",
	} = props;
	const phone = useIsPhone(),
		asSheet = presentation === "sheet" || (presentation === "auto" && phone);
	const [internalOpen, setInternalOpen] = React.useState(true),
		[busy, setBusy] = React.useState(false);
	const isOpen = open ?? internalOpen;
	const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null),
		live = React.useRef(false),
		pending = React.useRef(false);
	const suppressCloseClick = React.useRef(false);
	const returnFocus = React.useRef<HTMLElement | null>(null);
	const drag = React.useRef<{
			id: number;
			y: number;
			at: number;
			distance: number;
		} | null>(null),
		sheet = React.useRef<HTMLDivElement>(null);
	const change = React.useCallback(
		(value: boolean) => {
			if (pending.current && !value) return;
			if (open === undefined) setInternalOpen(value);
			onOpenChange?.(value);
		},
		[open, onOpenChange],
	);
	React.useEffect(() => {
		live.current = true;
		return () => {
			live.current = false;
			if (closeTimer.current) clearTimeout(closeTimer.current);
		};
	}, []);
	React.useEffect(() => {
		if (!isOpen && closeTimer.current) clearTimeout(closeTimer.current);
	}, [isOpen]);
	const slider = (
		<SwipeToConfirm
			{...swipe}
			onConfirm={async () => {
				pending.current = true;
				setBusy(true);
				try {
					return await swipe?.onConfirm?.();
				} finally {
					pending.current = false;
					if (live.current) setBusy(false);
				}
			}}
			onDone={() => {
				swipe?.onDone?.();
				if (asSheet && closeAfter > 0)
					closeTimer.current = setTimeout(() => {
						if (live.current) change(false);
					}, closeAfter);
			}}
		/>
	);
	if (!asSheet)
		return (
			<div
				className={`stc-panel stc-panel-card w-full bg-[var(--color-card,_var(--card,_#fff))] text-[var(--color-card-foreground,_var(--foreground,_#111))] font-[family-name:var(--stc-font,_inherit)] pt-5.5 px-5 pb-5 [&_:is(button,_[role="slider"]):focus-visible]:outline-2 [&_:is(button,_[role="slider"]):focus-visible]:outline-solid [&_:is(button,_[role="slider"]):focus-visible]:outline-[var(--stc-focus,_var(--color-primary,_#134e4a))] [&_:is(button,_[role="slider"]):focus-visible]:outline-offset-3 max-w-95 rounded-[28px] shadow-[0_0_0_1px_var(--color-border,_var(--border,_#ddd)),_0_24px_60px_#0002] ${className}`}
			>
				<PanelBody p={props} inSheet={false} busy={busy} />
				{slider}
			</div>
		);
	const content = (
		<>
			<Dialog.Overlay
				className={`stc-overlay fixed inset-0 z-50 bg-[#0006] ${sheetContainer === "parent" ? "stc-parent absolute" : ""}`}
			/>
			<Dialog.Content
				ref={sheet}
				className={`stc-panel stc-panel-sheet w-full bg-[var(--color-card,_var(--card,_#fff))] text-[var(--color-card-foreground,_var(--foreground,_#111))] font-[family-name:var(--stc-font,_inherit)] px-5 [&_:is(button,_[role="slider"]):focus-visible]:outline-2 [&_:is(button,_[role="slider"]):focus-visible]:outline-solid [&_:is(button,_[role="slider"]):focus-visible]:outline-[var(--stc-focus,_var(--color-primary,_#134e4a))] [&_:is(button,_[role="slider"]):focus-visible]:outline-offset-3 fixed bottom-0 left-0 right-0 z-51 rounded-[22px_22px_0_0] max-h-[90dvh] overflow-auto overscroll-contain pt-2 pb-[max(30px,_env(safe-area-inset-bottom))] shadow-[0_-10px_40px_#0003] animate-[stc-sheet-in_360ms_cubic-bezier(0.32,_0.72,_0,_1)] transition-[transform] duration-320 ease-[cubic-bezier(0.32,_0.72,_0,_1)] [&[data-state="closed"]]:animate-[stc-sheet-out_240ms_cubic-bezier(0.32,_0.72,_0,_1)] [&.stc-parent]:max-h-full motion-reduce:duration-80 motion-reduce:[&[data-state="closed"]]:duration-80 ${sheetContainer === "parent" ? "stc-parent absolute" : ""} ${className}`}
				onOpenAutoFocus={(event) => {
					returnFocus.current = document.activeElement as HTMLElement | null;
					event.preventDefault();
					sheet.current
						?.querySelector<HTMLElement>('[role="slider"]')
						?.focus({ preventScroll: true });
				}}
				onCloseAutoFocus={(event) => {
					event.preventDefault();
					if (returnFocus.current?.isConnected)
						returnFocus.current.focus({ preventScroll: true });
				}}
				onInteractOutside={(e) => {
					if (pending.current) e.preventDefault();
				}}
			>
				<Dialog.Description
					className={
						"stc-sr absolute w-0.25 h-0.25 overflow-hidden whitespace-nowrap"
					}
				>
					Confira as informações e deslize para confirmar.
				</Dialog.Description>
				<button
					type="button"
					className={
						"stc-grabber grid place-items-center bg-none border-0 w-full h-8 touch-none cursor-grab mt-0 mx-0 mb-2 text-inherit [&_span]:block [&_span]:w-9 [&_span]:h-1.25 [&_span]:rounded-[9px]"
					}
					aria-label="Fechar painel"
					disabled={busy}
					onClick={(event) => {
						if (event.detail !== 0 && suppressCloseClick.current) {
							suppressCloseClick.current = false;
							return;
						}
						change(false);
					}}
					onPointerDown={(e) => {
						if (busy || e.button !== 0 || !e.isPrimary) return;
						suppressCloseClick.current = false;
						drag.current = {
							id: e.pointerId,
							y: e.clientY,
							at: performance.now(),
							distance: 0,
						};
						if (sheet.current) sheet.current.style.transition = "none";
						e.currentTarget.setPointerCapture(e.pointerId);
					}}
					onPointerMove={(e) => {
						const d = drag.current;
						if (!d || d.id !== e.pointerId || !sheet.current) return;
						d.distance = Math.max(0, e.clientY - d.y);
						suppressCloseClick.current ||= d.distance > 8;
						sheet.current.style.transform = `translateY(${d.distance}px)`;
					}}
					onPointerUp={() => {
						const d = drag.current;
						drag.current = null;
						sheet.current?.style.removeProperty("transition");
						sheet.current?.style.removeProperty("transform");
						if (
							d &&
							(d.distance > 120 ||
								d.distance / Math.max(1, performance.now() - d.at) > 0.6)
						)
							change(false);
					}}
					onPointerCancel={() => {
						drag.current = null;
						suppressCloseClick.current = true;
						sheet.current?.style.removeProperty("transition");
						sheet.current?.style.removeProperty("transform");
					}}
					onLostPointerCapture={() => {
						if (!drag.current) return;
						drag.current = null;
						suppressCloseClick.current = true;
						sheet.current?.style.removeProperty("transition");
						sheet.current?.style.removeProperty("transform");
					}}
				>
					<span />
				</button>
				<PanelBody
					p={props}
					inSheet
					busy={busy}
					onClose={() => change(false)}
				/>
				{slider}
			</Dialog.Content>
		</>
	);
	return (
		<Dialog.Root open={isOpen} onOpenChange={change}>
			{sheetContainer === "viewport" ? (
				<Dialog.Portal>{content}</Dialog.Portal>
			) : (
				content
			)}
		</Dialog.Root>
	);
}
export default ConfirmPanel;
