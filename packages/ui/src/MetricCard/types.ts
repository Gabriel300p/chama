import type { ReactNode } from "react";

type MetricCardDensity = "comfortable" | "compact";
type MetricCardLayout = "card" | "inline";
type MetricCardTone =
	| "accent"
	| "danger"
	| "info"
	| "negative"
	| "neutral"
	| "positive"
	| "success"
	| "warning";

interface MetricCardTrend {
	label?: ReactNode;
	tone?: MetricCardTone;
	value: ReactNode;
}

interface MetricCardProps {
	"aria-label"?: string;
	caption?: ReactNode;
	className?: string;
	density?: MetricCardDensity;
	description?: ReactNode;
	icon?: ReactNode;
	iconClassName?: string;
	label: ReactNode;
	labelClassName?: string;
	layout?: MetricCardLayout;
	tone?: MetricCardTone;
	trend?: MetricCardTrend;
	value: ReactNode;
	valueClassName?: string;
}

export type {
	MetricCardDensity,
	MetricCardLayout,
	MetricCardTone,
	MetricCardTrend,
	MetricCardProps,
};
