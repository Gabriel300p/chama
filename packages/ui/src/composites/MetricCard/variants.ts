import type { MetricCardDensity, MetricCardTone } from "./types";

const iconToneClasses: Record<MetricCardTone, string> = {
	accent: "text-primary themed:text-(--chama-ui-link)",
	danger: "text-red-400 themed:text-(--chama-ui-error)",
	info: "text-cyan-300 themed:text-(--chama-ui-info)",
	negative: "text-red-400 themed:text-(--chama-ui-error)",
	neutral: "text-neutral-300 themed:text-muted-foreground",
	positive: "text-emerald-300 themed:text-(--chama-ui-success)",
	success: "text-emerald-300 themed:text-(--chama-ui-success)",
	warning: "text-amber-300 themed:text-(--chama-ui-warning)",
};

const trendToneClasses: Record<MetricCardTone, string> = {
	accent: "text-primary themed:text-(--chama-ui-link)",
	danger: "text-red-400 themed:text-(--chama-ui-error)",
	info: "text-cyan-300 themed:text-(--chama-ui-info)",
	negative: "text-red-400 themed:text-(--chama-ui-error)",
	neutral: "text-neutral-400 themed:text-muted-foreground",
	positive: "text-emerald-300 themed:text-(--chama-ui-success)",
	success: "text-emerald-300 themed:text-(--chama-ui-success)",
	warning: "text-amber-300 themed:text-(--chama-ui-warning)",
};

const densityClasses: Record<MetricCardDensity, string> = {
	comfortable: "p-5",
	compact: "p-3",
};

const headerGapClasses: Record<MetricCardDensity, string> = {
	comfortable: "gap-3",
	compact: "gap-2",
};

const iconSizeClasses: Record<MetricCardDensity, string> = {
	comfortable: "size-10",
	compact: "size-8",
};

const labelSizeClasses: Record<MetricCardDensity, string> = {
	comfortable: "text-sm",
	compact: "text-[11px]",
};

const bodySpacingClasses: Record<MetricCardDensity, string> = {
	comfortable: "mt-4",
	compact: "mt-3",
};

export {
	iconToneClasses,
	trendToneClasses,
	densityClasses,
	headerGapClasses,
	iconSizeClasses,
	labelSizeClasses,
	bodySpacingClasses,
};
