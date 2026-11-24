import { useId, useState } from "react";
import type { VisualRevision } from "../types";
import { HistoryCapture } from "./HistoryCapture";

function ComparisonSide({
	label,
	revisions,
	initial,
}: {
	label: string;
	revisions: VisualRevision[];
	initial: string;
}) {
	const id = useId();
	const [selected, setSelected] = useState(initial);
	const revision =
		revisions.find((item) => item.id === selected) ?? revisions[0];
	return (
		<div className="min-w-0 rounded-2xl bg-card p-4 sm:p-5">
			<label htmlFor={id} className="block text-sm font-semibold">
				{label}
			</label>
			<select
				id={id}
				value={revision.id}
				onChange={(event) => setSelected(event.target.value)}
				className="mt-2 min-h-12 w-full min-w-0 rounded-lg border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
			>
				{revisions.map((item, index) => (
					<option key={item.id} value={item.id}>
						{String(index + 1).padStart(2, "0")} · {item.title}
					</option>
				))}
			</select>
			<div className="mt-4">
				<HistoryCapture
					image={revision.image}
					alt={revision.alt}
					title={`${label} — ${revision.title}`}
				/>
			</div>
			<p className="mt-4 text-xs font-semibold text-editorial">
				{revision.date}
			</p>
			<p
				className="mt-2 text-sm leading-relaxed text-muted-foreground"
				aria-live="polite"
			>
				{revision.change}
			</p>
		</div>
	);
}

export function RevisionComparison({
	revisions,
}: {
	revisions: VisualRevision[];
}) {
	return (
		<div className="grid gap-5 lg:grid-cols-2">
			<ComparisonSide
				label="Primeiro olhar"
				revisions={revisions}
				initial={revisions[0].id}
			/>
			<ComparisonSide
				label="Comparar com"
				revisions={revisions}
				initial={revisions[revisions.length - 2].id}
			/>
		</div>
	);
}
