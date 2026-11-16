import type { Contact } from "@chama/domain";
import { type DataTableProps, Status } from "@chama/ui/composites";
import { Button } from "@chama/ui/primitives";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { formatRequestedAt } from "../../model/history";
import { Styles } from "./styles";

function historyColumns(
	open: (id: string) => void,
): DataTableProps<Contact>["columns"] {
	return [
		{
			id: "reference",
			accessorKey: "reference",
			header: "Pedido",
			enableHiding: false,
			sortDescFirst: false,
			cell: ({ row }) => (
				<strong className="whitespace-nowrap">{row.original.reference}</strong>
			),
		},
		{
			id: "message",
			accessorKey: "message",
			header: "Mensagem",
			enableSorting: false,
			cell: ({ row }) => (
				<p className={Styles.message}>{row.original.message}</p>
			),
		},
		{
			id: "status",
			accessorKey: "status",
			header: "Situação",
			sortDescFirst: false,
			cell: ({ row }) => <Status status={row.original.status} />,
		},
		{
			id: "createdAt",
			accessorKey: "createdAt",
			header: "Solicitado em",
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
