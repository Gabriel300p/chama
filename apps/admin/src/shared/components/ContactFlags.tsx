import {
	type Contact,
	hasReopened,
	hasResponsibilityIssue,
} from "@chama/domain";

function ContactFlags({ contact }: { contact: Contact }) {
	return (
		<span className="flex flex-wrap gap-2 text-xs">
			{hasReopened(contact) && (
				<span className="rounded bg-secondary px-2 py-1 text-foreground">
					Teve reabertura
				</span>
			)}
			{hasResponsibilityIssue(contact) && (
				<span
					className="rounded bg-warning/10 px-2 py-1 text-warning"
					title="Confira com a operação fora do Chama. O vínculo não foi alterado."
				>
					Responsabilidade a conferir
				</span>
			)}
		</span>
	);
}
export { ContactFlags };
