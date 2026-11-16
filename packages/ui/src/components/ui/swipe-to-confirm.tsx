"use client";

import { ArrowRight, Check, LoaderCircle, X } from "lucide-react";
import { Dialog } from "radix-ui";
import * as React from "react";
import "./swipe-to-confirm.css";

export type SwipeState = "idle" | "loading" | "done" | "error";
export type SwipeToConfirmProps = {
	label?: string;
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
			className={`stc-root ${className}`}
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
				className="stc-track"
				data-dragging={dragging || undefined}
				data-armed={armed || undefined}
				aria-busy={state === "loading"}
			>
				<div className="stc-fill-mask" aria-hidden="true">
					<div ref={fill} className="stc-fill" />
				</div>
				<div ref={text} className="stc-label" aria-hidden="true">
					{state === "error"
						? "Deslize para tentar novamente"
						: armed
							? "Toque novamente para confirmar"
							: label}
				</div>
				<div className="stc-success" aria-hidden="true">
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
					className="stc-knob"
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
					<span className="stc-glyph">
						{state === "loading" ? (
							<LoaderCircle size={26} className="stc-spinner" />
						) : (
							(icon ?? <ArrowRight size={26} />)
						)}
					</span>
				</div>
			</div>
			<output className="stc-sr" aria-live="polite">
				{state === "loading"
					? "Confirmando…"
					: state === "done"
						? doneLabel
						: armed
							? "Toque novamente para confirmar"
							: ""}
			</output>
			{error && (
				<p className="stc-error" role="alert">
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
	const heading = <h2 className="stc-panel-title">{p.title}</h2>;
	return (
		<>
			<header className="stc-panel-header">
				<div>
					{inSheet ? <Dialog.Title asChild>{heading}</Dialog.Title> : heading}
					{p.caption && <p className="stc-panel-caption">{p.caption}</p>}
				</div>
				{inSheet && (
					<button
						type="button"
						className="stc-close"
						disabled={busy}
						onClick={onClose}
						aria-label="Fechar"
					>
						<X size={16} />
					</button>
				)}
			</header>
			{p.party && (
				<div className="stc-party">
					<span className="stc-avatar">
						{p.party.avatar ?? p.party.name.trim().charAt(0).toUpperCase()}
					</span>
					<div>
						<strong>{p.party.name}</strong>
						{p.party.detail && <p>{p.party.detail}</p>}
					</div>
				</div>
			)}
			{p.amount && (
				<div className="stc-amount">
					<div>
						<strong>{p.amount.value}</strong>
						{p.amount.token && (
							<span className="stc-token">
								{p.amount.token.icon && <span>{p.amount.token.icon}</span>}
								{p.amount.token.symbol}
							</span>
						)}
					</div>
					{p.amount.fiat && <p>{p.amount.fiat}</p>}
				</div>
			)}
			{p.hero && <div className="stc-panel-hero">{p.hero}</div>}
			{p.rows?.length ? (
				<dl className="stc-rows">
					{p.rows.map((row) => (
						<div key={row.label}>
							<dt>{row.label}</dt>
							<dd>{row.value}</dd>
						</div>
					))}
				</dl>
			) : (
				<div className="stc-panel-gap" />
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
			<div className={`stc-panel stc-panel-card ${className}`}>
				<PanelBody p={props} inSheet={false} busy={busy} />
				{slider}
			</div>
		);
	const content = (
		<>
			<Dialog.Overlay
				className={`stc-overlay ${sheetContainer === "parent" ? "stc-parent" : ""}`}
			/>
			<Dialog.Content
				ref={sheet}
				className={`stc-panel stc-panel-sheet ${sheetContainer === "parent" ? "stc-parent" : ""} ${className}`}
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
				<Dialog.Description className="stc-sr">
					Confira as informações e deslize para confirmar.
				</Dialog.Description>
				<button
					type="button"
					className="stc-grabber"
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
