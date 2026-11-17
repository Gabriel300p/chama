import type { Period } from "@chama/domain";

const options = [
	{ value: "today", label: "Hoje" },
	{ value: "7d", label: "7 dias" },
	{ value: "30d", label: "30 dias" },
] as const;
function PeriodPicker({
	value,
	change,
}: {
	value: Period;
	change: (period: Period) => void;
}) {
	return (
		<fieldset
			aria-label="Período"
			className="inline-flex flex-wrap gap-1 rounded-2xl bg-card p-1"
		>
			<legend className="sr-only">Período</legend>
			{options.map((option) => (
				<button
					key={option.value}
					type="button"
					aria-pressed={value === option.value}
					onClick={() => change(option.value)}
					className="min-h-12 rounded-xl px-4 text-sm text-muted-foreground transition-[background-color,color,box-shadow] duration-200 hover:text-foreground aria-pressed:bg-secondary aria-pressed:font-semibold aria-pressed:text-foreground aria-pressed:shadow-admin-nav motion-reduce:transition-none"
				>
					{option.label}
				</button>
			))}
		</fieldset>
	);
}
export { PeriodPicker };
