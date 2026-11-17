import {
	CaretDownIcon,
	CaretUpIcon,
	CheckCircleIcon,
	InfoIcon,
	WarningCircleIcon,
	WarningIcon,
	XIcon,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { cn } from "../../cn";
import { Button } from "../../primitives/Button/Button";
import {
	TOAST_CONFIG,
	type ToastData,
	type ToastLabels,
	type ToastType,
} from "./types";

interface ToastItemProps {
	toast: ToastData;
	labels: ToastLabels;
	onClose: (id: string) => void;
	onPause?: (id: string) => void;
	onResume?: (id: string) => void;
	onStopAutoClose?: (id: string) => void;
}

const TOAST_ICONS = {
	success: CheckCircleIcon,
	error: WarningCircleIcon,
	warning: WarningIcon,
	info: InfoIcon,
} satisfies Record<ToastType, typeof CheckCircleIcon>;

export function ToastItem({
	toast,
	labels,
	onClose,
	onPause,
	onResume,
	onStopAutoClose,
}: ToastItemProps) {
	const [isHovered, setIsHovered] = useState(false);
	const [isFocused, setIsFocused] = useState(false);
	const reducedMotion = useReducedMotion();
	const [isMessageExpanded, setIsMessageExpanded] = useState(false);
	const [isPermanentlyPaused, setIsPermanentlyPaused] = useState(false);

	const Icon = TOAST_ICONS[toast.type];
	const duration = toast.duration ?? TOAST_CONFIG.duration[toast.type];
	const initialTimeLeft = Math.ceil(duration / 1000);
	const displayMessage =
		toast.showDescriptionPreview === false
			? toast.message
			: (toast.description ?? toast.message);
	const hasMessage = Boolean(displayMessage);
	const isMessageExpandable = Boolean(toast.expandable && hasMessage);
	const showStopMessage = Boolean(toast.showStopMessage);

	const handlePermanentPause = () => {
		setIsPermanentlyPaused(true);
		onStopAutoClose?.(toast.id);
	};

	const toggleMessageExpansion = () => {
		setIsMessageExpanded((currentValue) => !currentValue);
	};

	return (
		<motion.div
			data-slot="toast"
			layout={!reducedMotion}
			initial={reducedMotion ? false : { opacity: 0, x: 300, scale: 0.9 }}
			animate={{ opacity: 1, x: 0, scale: 1 }}
			exit={{ opacity: 0, x: 400, scale: 0.95 }}
			transition={
				reducedMotion
					? { duration: 0 }
					: { type: "spring", damping: 25, stiffness: 200, mass: 0.5 }
			}
			className={cn(
				"relative flex w-full max-w-md items-start gap-3 overflow-hidden rounded-xl rounded-bl-sm border border-border bg-card p-4 text-foreground shadow-xl shadow-black/20 backdrop-blur-md transition-[box-shadow,transform] duration-300 ease-out hover:scale-[1.02] hover:shadow-2xl motion-reduce:transform-none motion-reduce:transition-none",
				toast.variant === "brand" &&
					"rounded-2xl border-transparent bg-(--toast-brand-background) [--foreground:var(--toast-brand-foreground)] [--muted-foreground:var(--toast-brand-muted)]",
			)}
			style={{ marginBottom: TOAST_CONFIG.spacing }}
			onMouseEnter={() => {
				setIsHovered(true);
				onPause?.(toast.id);
			}}
			onMouseLeave={() => {
				setIsHovered(false);
				if (!isFocused) onResume?.(toast.id);
			}}
			onFocusCapture={() => {
				setIsFocused(true);
				onPause?.(toast.id);
			}}
			onBlurCapture={(event) => {
				if (
					event.relatedTarget instanceof Node &&
					event.currentTarget.contains(event.relatedTarget)
				)
					return;
				setIsFocused(false);
				if (!isHovered) onResume?.(toast.id);
			}}
			role={toast.type === "error" ? "alert" : "status"}
			aria-atomic="true"
		>
			<div className="flex w-full flex-col items-start gap-1.5">
				<div className="flex w-full items-start justify-between gap-2">
					<div className="flex min-w-0 flex-1 items-start gap-3">
						<Icon
							className={cn(
								"size-5 shrink-0",
								toast.type === "success" && "text-success",
								toast.type === "error" && "text-destructive",
								toast.type === "warning" && "text-warning",
								toast.type === "info" && "text-info",
								toast.variant === "brand" && "text-(--toast-brand-accent)",
							)}
							aria-hidden="true"
						/>
						<h3
							className={cn(
								"themed:font-brand-heading themed:font-display",
								cn(
									"min-w-0 text-sm leading-tight font-semibold break-words text-foreground dark:text-foreground",
									toast.variant === "brand" &&
										"font-display text-base font-medium",
								),
							)}
						>
							{toast.title}
						</h3>
					</div>

					<div className="flex flex-shrink-0 items-center gap-1">
						{isMessageExpandable ? (
							<Button
								variant="ghost"
								size="sm"
								onClick={toggleMessageExpansion}
								aria-expanded={isMessageExpanded}
								className="size-6 min-h-6 rounded-md p-0 opacity-70 hover:opacity-100"
								title={
									isMessageExpanded
										? labels.collapseMessage
										: labels.expandMessage
								}
								aria-label={
									isMessageExpanded
										? labels.collapseMessage
										: labels.expandMessage
								}
							>
								{isMessageExpanded ? (
									<CaretUpIcon className="h-4 w-4" />
								) : (
									<CaretDownIcon className="h-4 w-4" />
								)}
							</Button>
						) : null}

						<Button
							variant="ghost"
							size="sm"
							className={cn(
								"size-6 min-h-6 rounded-md p-0 opacity-70 hover:opacity-100",
								toast.variant === "brand" && "size-11 min-h-11 opacity-100",
							)}
							onClick={() => onClose(toast.id)}
							aria-label={labels.closeNotification || labels.close}
						>
							<XIcon className="h-4 w-4" />
						</Button>
					</div>
				</div>

				<div className="min-w-0 flex-1 pr-2">
					{hasMessage ? (
						<div className="mt-1">
							{isMessageExpandable ? (
								<>
									{!isMessageExpanded ? (
										<p className="line-clamp-1 text-sm leading-relaxed text-muted-foreground dark:text-muted-foreground">
											{displayMessage}
										</p>
									) : null}

									<motion.div
										initial={false}
										animate={{
											height: isMessageExpanded ? "auto" : 0,
											opacity: isMessageExpanded ? 1 : 0,
										}}
										transition={{
											duration: reducedMotion ? 0 : 0.3,
											ease: "easeInOut",
										}}
										className="overflow-hidden"
									>
										{isMessageExpanded ? (
											<p className="text-sm leading-relaxed text-muted-foreground dark:text-muted-foreground">
												{displayMessage}
											</p>
										) : null}
									</motion.div>
								</>
							) : (
								<p className="text-sm leading-relaxed text-muted-foreground dark:text-muted-foreground">
									{displayMessage}
								</p>
							)}
						</div>
					) : null}

					{showStopMessage && !toast.persistent && !isPermanentlyPaused ? (
						<div className="mt-3 text-xs text-muted-foreground">
							{labels.autoCloseMessage(initialTimeLeft)}{" "}
							<button
								type="button"
								onClick={handlePermanentPause}
								className="cursor-pointer text-muted-foreground underline transition-opacity hover:opacity-80 dark:text-foreground"
							>
								{labels.stopAutoClose}
							</button>
						</div>
					) : null}

					{toast.action ? (
						<div className="mt-3">
							<Button
								variant="outline"
								size="sm"
								onClick={toast.action.onClick}
								className="h-7 min-h-7 rounded-md px-3 py-0 text-xs font-medium"
							>
								{toast.action.label}
							</Button>
						</div>
					) : null}
				</div>
			</div>

			{!toast.persistent && !isPermanentlyPaused ? (
				<div
					data-bboss-toast-progress="true"
					className={cn(
						"absolute bottom-0 left-0 h-1 w-full rounded-b-xl",
						toast.type === "success" && "bg-success",
						toast.type === "error" && "bg-destructive",
						toast.type === "warning" && "bg-warning",
						toast.type === "info" && "bg-info",
						toast.variant === "brand" && "bg-(--toast-brand-accent)",
					)}
					style={{
						animation: `bboss-toast-progress ${duration}ms linear forwards`,
						animationPlayState: isHovered || isFocused ? "paused" : "running",
						transformOrigin: "left center",
					}}
					aria-hidden="true"
				/>
			) : null}
		</motion.div>
	);
}
