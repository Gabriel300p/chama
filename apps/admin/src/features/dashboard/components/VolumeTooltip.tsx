import type { TooltipContentProps } from "recharts";

function VolumeTooltip({
	active,
	payload,
	label,
}: Pick<TooltipContentProps<number, string>, "active" | "payload" | "label">) {
	if (!active || !payload.length) return null;
	const count = payload[0]?.value;
	return (
		<div className="rounded-xl border border-border bg-card px-4 py-3 text-xs text-foreground shadow-xl">
			<p className="font-semibold">{label}</p>
			<p className="mt-2 flex items-center gap-3">
				<span aria-hidden="true" className="size-2 rounded-full bg-primary" />
				<span className="text-muted-foreground">Solicitações</span>
				<span className="ml-2 font-semibold tabular-nums">{count}</span>
			</p>
		</div>
	);
}
export { VolumeTooltip };
