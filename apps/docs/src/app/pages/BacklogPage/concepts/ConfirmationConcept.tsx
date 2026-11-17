import { ArrowCounterClockwiseIcon, CheckIcon } from "@phosphor-icons/react";

export function ConfirmationConcept() {
	return (
		<div className="grid w-full max-w-xs grid-cols-2 gap-4 rounded-2xl bg-secondary px-4 py-6 text-center text-xs text-foreground shadow-sm">
			{[
				{
					label: "Entregador",
					result: "Confirma pelo deslize",
					Icon: CheckIcon,
				},
				{
					label: "Loja",
					result: "Finaliza ou reabre",
					Icon: ArrowCounterClockwiseIcon,
				},
			].map(({ label, result, Icon }) => (
				<div key={label}>
					<p className="font-medium">{label}</p>
					<span className="mx-auto my-3 grid size-11 place-items-center rounded-full bg-success/10 text-success">
						<Icon size={23} weight="bold" />
					</span>
					<p className="leading-relaxed text-muted-foreground">{result}</p>
				</div>
			))}
		</div>
	);
}
