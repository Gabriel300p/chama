import type { ReactNode } from "react";
import { cn } from "../../cn";
import type { MetricCardProps } from "./types";
import {
	bodySpacingClasses,
	densityClasses,
	headerGapClasses,
	iconSizeClasses,
	iconToneClasses,
	labelSizeClasses,
	trendToneClasses,
} from "./variants";

function hasRenderableContent(value: ReactNode) {
	return value !== null && value !== undefined && value !== false;
}

function MetricCard({
	"aria-label": ariaLabel,
	caption,
	className,
	density = "comfortable",
	description,
	icon,
	iconClassName,
	label,
	labelClassName,
	layout = "card",
	tone = "accent",
	trend,
	value,
	valueClassName,
}: MetricCardProps) {
	const isCardLayout = layout === "card";
	const rootClassName = isCardLayout
		? cn(
				"border-border bg-card text-card-foreground min-w-0 overflow-hidden rounded-lg border shadow-sm shadow-black/10",
				densityClasses[density],
			)
		: "text-card-foreground min-w-0";

	return (
		<article aria-label={ariaLabel} className={cn(rootClassName, className)}>
			<div
				className={cn(
					"flex min-w-0 items-start justify-between",
					headerGapClasses[density],
				)}
			>
				<div className="min-w-0">
					<p
						className={cn(
							"text-muted-foreground leading-5 font-medium break-words",
							labelSizeClasses[density],
							labelClassName,
						)}
					>
						{label}
					</p>
					<p
						className={cn(
							"text-card-foreground mt-2 text-3xl leading-none font-semibold tracking-normal break-words",
							valueClassName,
						)}
					>
						{value}
					</p>
				</div>

				{hasRenderableContent(icon) ? (
					<span
						className={cn(
							"border-border bg-muted/70 flex shrink-0 items-center justify-center rounded-md border",
							iconSizeClasses[density],
							iconToneClasses[tone],
							iconClassName,
						)}
						data-metric-tone={tone}
						aria-hidden="true"
					>
						{icon}
					</span>
				) : null}
			</div>

			{hasRenderableContent(description) ? (
				<p
					className={cn(
						"text-muted-foreground text-sm leading-5",
						bodySpacingClasses[density],
					)}
				>
					{description}
				</p>
			) : null}

			{trend ? (
				<p
					data-metric-tone={trend.tone ?? "neutral"}
					className={cn(
						"mt-2 text-sm font-medium",
						trendToneClasses[trend.tone ?? "neutral"],
					)}
				>
					{hasRenderableContent(trend.label) ? (
						<span>{trend.label} </span>
					) : null}
					{trend.value}
				</p>
			) : null}

			{hasRenderableContent(caption) ? (
				<p className="text-muted-foreground/80 mt-2 text-xs leading-5">
					{caption}
				</p>
			) : null}
		</article>
	);
}

export { MetricCard };

export type { MetricCardProps, MetricCardTone, MetricCardTrend } from "./types";
