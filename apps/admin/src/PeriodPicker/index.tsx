import type { Period } from "@chama/domain";

const Options = [
	{ value: "today", label: "Hoje" },
	{ value: "7d", label: "7 dias" },
	{ value: "30d", label: "30 dias" },
] as const;
function PeriodPicker({
	value,
	change,
}: {
	value: Period;
	change: (value: Period) => void;
}) {
	return (
		<fieldset className="period-picker" aria-label="Período">
			<legend className="sr-only">Período</legend>
			{Options.map((option) => (
				<button
					key={option.value}
					type="button"
					aria-pressed={value === option.value}
					onClick={() => change(option.value)}
				>
					{option.label}
				</button>
			))}
		</fieldset>
	);
}
export { PeriodPicker };
