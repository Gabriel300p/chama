import type { Contact } from "@chama/domain";
import { contactStatusLabel } from "@chama/domain";
import { type CrudMobileCardConfig, Status } from "@chama/ui/composites";
import { Button } from "@chama/ui/primitives";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { formatRequestedAt } from "../../model/history";

function historyMobileCard(
	contact: Contact,
	hidden: string[],
	open: (id: string) => void,
): CrudMobileCardConfig {
	return {
		title: `Pedido ${contact.reference}`,
		hidePreviewWhenExpanded: true,
		subtitle: hidden.includes("status") ? undefined : (
			<Status status={contact.status} label={contactStatusLabel(contact)} />
		),
		previewItem: hidden.includes("message")
			? undefined
			: {
					id: "preview",
					label: "Mensagem",
					layout: "stacked",
					value: contact.message,
					valueClassName: "line-clamp-2 break-words",
				},
		detailItems: [
			...(!hidden.includes("message")
				? [
						{
							id: "message",
							label: "Mensagem",
							layout: "stacked" as const,
							value: contact.message,
							valueClassName: "whitespace-pre-wrap break-words",
						},
					]
				: []),
			...(!hidden.includes("createdAt")
				? [
						{
							id: "createdAt",
							label: "Solicitado em",
							layout: "stacked" as const,
							value: formatRequestedAt(contact.createdAt),
						},
					]
				: []),
		],
		actions: (
			<Button
				type="button"
				variant="ghost"
				size="icon"
				className="min-h-12 min-w-12"
				onClick={() => open(contact.id)}
				aria-label={`Ver pedido ${contact.reference}`}
			>
				<ArrowUpRightIcon aria-hidden="true" />
			</Button>
		),
	};
}
export { historyMobileCard };
