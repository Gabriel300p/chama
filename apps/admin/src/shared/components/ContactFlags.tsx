import {
	type Contact,
	hasReopened,
	hasResponsibilityIssue,
} from "@chama/domain";

import {
	ArrowCounterClockwiseIcon,
	WarningCircleIcon,
} from "@phosphor-icons/react";

function ContactFlags({ contact }: { contact: Contact }) {
	return (
		<span className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
			{hasReopened(contact) && (
				<span className="inline-flex items-center gap-1.5">
					<ArrowCounterClockwiseIcon className="size-3.5" aria-hidden="true" />
					Contato reaberto
				</span>
			)}
			{hasResponsibilityIssue(contact) && (
				<span
					className="inline-flex items-center gap-1.5 text-warning"
					title="Confira com a operação fora do Chama. O vínculo não foi alterado."
				>
					<WarningCircleIcon className="size-3.5" aria-hidden="true" />
					Vínculo a conferir
				</span>
			)}
		</span>
	);
}
export { ContactFlags };
