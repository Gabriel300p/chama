import { type Contact, minutesWaiting } from "@chama/domain";
import type {
	CrudMobileCardConfig,
	CrudMobileListLabels,
} from "@chama/ui/composites";
import { Button } from "@chama/ui/primitives";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { AttentionBadge } from "../../../shared/components/AttentionBadge";
import { ContactFlags } from "../../../shared/components/ContactFlags";
import { ContactStatus } from "../../../shared/components/ContactStatus";
import { EntityLink } from "../../../shared/components/EntityLink";
import { dateTime, waitingLabel } from "../../../shared/format";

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
	hidden = "",
): CrudMobileCardConfig {
	return {
		className: "rounded-2xl border-0 bg-secondary/35 shadow-none",
		appearance: "soft",
		subtitleClassName: "whitespace-normal text-xs",
		title: (
			<button
				type="button"
				className="min-h-12 text-left font-display text-xl font-[650] text-foreground underline-offset-4 hover:underline"
				onClick={() => open(contact.id)}
			>
				#{contact.reference}
			</button>
		),
		subtitle: hidden.split(",").includes("createdAt")
			? undefined
			: dateTime(contact.createdAt),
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
		previewItem: hidden.split(",").includes("status")
			? undefined
			: {
					className: "grid-cols-1 gap-2",
					valueClassName: "text-left",
					id: "status",
					label: "Situação",
					value: (
						<div className="flex flex-wrap items-center gap-x-3 gap-y-2">
							<ContactStatus
								status={contact.status}
								closureKind={contact.closureKind}
							/>
							<ContactFlags contact={contact} />
							<AttentionBadge contact={contact} minutes={minutes} />
						</div>
					),
				},
		detailItems: [
			{
				id: "store",
				label: "Loja / contato",
				value: (
					<div>
						<EntityLink
							kind="stores"
							id={contact.storeId}
							name={contact.store}
						/>
						<p className="text-xs text-muted-foreground">
							{contact.contactName || "Equipe da loja"}
						</p>
					</div>
				),
			},
			{
				id: "courier",
				label: "Entregador",
				value: (
					<EntityLink
						kind="couriers"
						id={contact.courierId}
						name={contact.courier}
					/>
				),
			},
			{
				id: "waiting",
				label: "Espera",
				value:
					contact.status === "pending"
						? waitingLabel(minutesWaiting(contact))
						: "—",
			},
		].filter((item) => !hidden.split(",").includes(item.id)),
	};
}
export { contactMobileCard, contactMobileLabels };
