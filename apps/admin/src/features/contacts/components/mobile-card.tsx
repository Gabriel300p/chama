import { type Contact, minutesWaiting } from "@chama/domain";
import type {
	CrudMobileCardConfig,
	CrudMobileListLabels,
} from "@chama/ui/composites";
import { Button } from "@chama/ui/primitives";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { AttentionBadge } from "../../../shared/components/AttentionBadge";
import { ContactStatus } from "../../../shared/components/ContactStatus";
import { dateTime, waitingLabel } from "../../../shared/format";
import type { TablePreferences } from "../../../shared/preferences/schema";

const contactMobileLabels: CrudMobileListLabels = {
	listLabel: "Solicitações de contato e situação do retorno",
	collapseAll: "Recolher todos",
	collapseRow: "Recolher informações",
	expandAll: "Expandir todos",
	expandRow: "Expandir informações",
	deselectAll: "Desmarcar todos",
	selectAll: "Selecionar todos",
	selectRow: "Selecionar contato",
	selectedOfTotal: (selected, total) => `${selected} de ${total} selecionados`,
	totalSummary: (total) => `${total} contatos`,
};
function contactMobileCard(
	contact: Contact,
	open: (id: string) => void,
	minutes: number,
	preferences: TablePreferences,
): CrudMobileCardConfig {
	return {
		title: (
			<button
				type="button"
				className="min-h-12 text-left underline-offset-4 hover:underline"
				onClick={() => open(contact.id)}
			>
				#{contact.reference}
			</button>
		),
		subtitle: dateTime(contact.createdAt),
		actions: (
			<Button
				variant="ghost"
				size="icon"
				className="min-h-12 min-w-12"
				aria-label={`Ver pedido ${contact.reference}`}
				onClick={() => open(contact.id)}
			>
				<ArrowUpRightIcon aria-hidden="true" />
			</Button>
		),
		previewItem: {
			id: "status",
			label: "Situação",
			value: (
				<div className="flex flex-col items-end gap-2">
					<ContactStatus status={contact.status} />
					<AttentionBadge contact={contact} minutes={minutes} />
				</div>
			),
		},
		detailItems: [
			...(preferences.columns.store
				? [
						{
							id: "store",
							label: "Loja / contato",
							value: `${contact.store} · ${contact.contactName || "Equipe da loja"}`,
						},
					]
				: []),
			...(preferences.columns.courier
				? [{ id: "courier", label: "Entregador", value: contact.courier }]
				: []),
			...(preferences.columns.waiting
				? [
						{
							id: "waiting",
							label: "Espera",
							value:
								contact.status === "pending"
									? waitingLabel(minutesWaiting(contact))
									: "—",
						},
					]
				: []),
		],
	};
}
export { contactMobileCard, contactMobileLabels };
