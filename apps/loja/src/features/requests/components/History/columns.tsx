import type { Contact } from "@chama/domain";
import { contactStatusLabel } from "@chama/domain";
import {
	type ResponsiveCrudDataTableProps,
	Status,
	TableSort,
} from "@chama/ui/composites";
import { Button } from "@chama/ui/primitives";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { formatRequestedAt } from "../../model/history";

function historyColumns(
	open: (id: string) => void,
): ResponsiveCrudDataTableProps<Contact, unknown>["columns"] {
	return [
		{
			id: "reference",
			meta: { label: "Pedido" },
			accessorKey: "reference",
			header: ({ column }) => (
				<TableSort column={column} ariaLabel="Pedido">
					Pedido
				</TableSort>
			),
			enableHiding: false,
			sortDescFirst: false,
			cell: ({ row }) => (
				<strong className="whitespace-nowrap">{row.original.reference}</strong>
			),
		},
		{
			id: "message",
			meta: { label: "Mensagem" },
			accessorKey: "message",
			header: () => <span className="block text-left">Mensagem</span>,
			enableSorting: false,
			cell: ({ row }) => (
				<p className="line-clamp-2 min-w-40 max-w-96 break-words text-sm leading-relaxed text-muted-foreground">
					{row.original.message}
				</p>
			),
		},
		{
			id: "status",
			meta: { label: "Situação" },
			accessorKey: "status",
			header: ({ column }) => (
				<TableSort column={column} ariaLabel="Situação">
					Situação
				</TableSort>
			),
			sortDescFirst: false,
			cell: ({ row }) => (
				<Status
					status={row.original.status}
					label={contactStatusLabel(row.original)}
				/>
			),
		},
		{
			id: "createdAt",
			meta: { label: "Solicitado em" },
			accessorKey: "createdAt",
			header: ({ column }) => (
				<TableSort column={column} ariaLabel="Solicitado em">
					Solicitado em
				</TableSort>
			),
			sortDescFirst: true,
			cell: ({ row }) => (
				<time
					className="whitespace-nowrap text-xs text-muted-foreground"
					dateTime={row.original.createdAt}
				>
					{formatRequestedAt(row.original.createdAt)}
				</time>
			),
		},
		{
			id: "actions",
			meta: { label: "Ação" },
			header: "Ação",
			enableSorting: false,
			enableHiding: false,
			cell: ({ row }) => (
				<Button
					type="button"
					variant="ghost"
					size="icon"
					onClick={() => open(row.original.id)}
					aria-label={`Ver pedido ${row.original.reference}`}
				>
					<ArrowUpRightIcon aria-hidden="true" />
				</Button>
			),
		},
	];
}
export { historyColumns };
