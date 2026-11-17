import { type Contact, minutesWaiting } from "@chama/domain";
import { TableSort } from "@chama/ui/composites";
import { Button } from "@chama/ui/primitives";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import type { ColumnDef } from "@tanstack/react-table";
import { AttentionBadge } from "../../../shared/components/AttentionBadge";
import { ContactFlags } from "../../../shared/components/ContactFlags";
import { ContactStatus } from "../../../shared/components/ContactStatus";
import { EntityLink } from "../../../shared/components/EntityLink";
import { dateTime, waitingLabel } from "../../../shared/format";

function contactColumns(
	open: (id: string) => void,
	attentionMinutes: number,
): ColumnDef<Contact>[] {
	return [
		{
			id: "reference",
			enableHiding: false,
			accessorKey: "reference",
			meta: { label: "Pedido" },
			header: ({ column }) => (
				<TableSort column={column} ariaLabel="Pedido">
					Pedido
				</TableSort>
			),
			cell: ({ row: { original: contact } }) => (
				<div>
					<button
						type="button"
						onClick={() => open(contact.id)}
						className="inline-flex min-h-12 items-center font-semibold text-foreground underline-offset-4 hover:underline"
					>
						#{contact.reference}
					</button>
				</div>
			),
		},
		{
			id: "createdAt",
			accessorKey: "createdAt",
			meta: { label: "Data de criação" },
			header: ({ column }) => (
				<TableSort column={column} ariaLabel="Data de criação">
					Data
				</TableSort>
			),
			cell: ({ row: { original: contact } }) => (
				<time
					dateTime={contact.createdAt}
					className="text-xs tabular-nums text-muted-foreground"
				>
					{dateTime(contact.createdAt)}
				</time>
			),
		},
		{
			id: "store",
			accessorKey: "store",
			meta: { label: "Loja / contato" },
			header: ({ column }) => (
				<TableSort column={column} ariaLabel="Loja / contato">
					Loja / contato
				</TableSort>
			),
			cell: ({ row: { original: contact } }) => (
				<div>
					<EntityLink kind="stores" id={contact.storeId} name={contact.store} />
					<p className="mt-1 text-xs text-muted-foreground">
						{contact.contactName || "Equipe da loja"}
					</p>
				</div>
			),
		},
		{
			id: "courier",
			accessorKey: "courier",
			meta: { label: "Entregador" },
			header: ({ column }) => (
				<TableSort column={column} ariaLabel="Entregador">
					Entregador
				</TableSort>
			),
			cell: ({ row: { original: contact } }) => (
				<div className="flex items-center gap-2.5">
					<span
						aria-hidden="true"
						className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-[10px] text-muted-foreground"
					>
						{contact.courier
							.split(" ")
							.map((part) => part[0])
							.slice(0, 2)
							.join("")}
					</span>
					<EntityLink
						kind="couriers"
						id={contact.courierId}
						name={contact.courier}
					/>
				</div>
			),
		},
		{
			id: "status",
			accessorKey: "status",
			meta: { label: "Situação" },
			header: ({ column }) => (
				<TableSort column={column} ariaLabel="Situação">
					Situação
				</TableSort>
			),
			cell: ({ row }) => (
				<div className="space-y-2">
					<ContactStatus
						status={row.original.status}
						closureKind={row.original.closureKind}
					/>
					<ContactFlags contact={row.original} />
					<AttentionBadge contact={row.original} minutes={attentionMinutes} />
				</div>
			),
		},
		{
			id: "waiting",
			accessorFn: (contact) => contact.createdAt,
			meta: { label: "Espera" },
			header: ({ column }) => (
				<TableSort column={column} ariaLabel="Espera">
					Espera
				</TableSort>
			),
			cell: ({ row }) => (
				<span className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">
					{row.original.status === "pending"
						? waitingLabel(minutesWaiting(row.original))
						: "—"}
				</span>
			),
		},
		{
			id: "details",
			enableHiding: false,
			meta: { label: "Detalhes" },
			header: () => <span className="sr-only">Detalhes</span>,
			enableSorting: false,
			cell: ({ row }) => (
				<Button
					variant="ghost"
					size="icon"
					className="min-h-12 min-w-12 text-muted-foreground"
					aria-label={`Ver pedido ${row.original.reference}`}
					onClick={() => open(row.original.id)}
				>
					<ArrowUpRightIcon />
				</Button>
			),
		},
	];
}
export { contactColumns };
