import { DataTable, type DataTableProps } from "@chama/ui/data-table";
import { useState } from "react";

interface ExampleRow {
	id: string;
	reference: string;
	minutes: number;
}
const rows: ExampleRow[] = [
	{ id: "a", reference: "Exemplo A", minutes: 12 },
	{ id: "b", reference: "Exemplo B", minutes: 5 },
	{ id: "c", reference: "Exemplo C", minutes: 24 },
];
const columns: DataTableProps<ExampleRow>["columns"] = [
	{ accessorKey: "reference", header: "Referência" },
	{ accessorKey: "minutes", header: "Espera em minutos" },
];
function DataTableDemo() {
	const [sorting, setSorting] = useState<DataTableProps<ExampleRow>["sorting"]>(
		[{ id: "minutes", desc: true }],
	);
	const order = sorting[0];
	const sorted = [...rows].sort(
		(a, b) =>
			(order?.id === "reference"
				? a.reference.localeCompare(b.reference)
				: a.minutes - b.minutes) * (order?.desc ? -1 : 1),
	);
	return (
		<div className="docs-component-demo">
			<DataTable
				columns={columns}
				data={sorted}
				sorting={sorting}
				onSortingChange={setSorting}
				getRowId={(row) => row.id}
				caption="Registros fictícios para explorar ordenação"
				renderMobile={(row) => (
					<div className="docs-table-mobile-example">
						<strong>{row.reference}</strong>
						<p>{row.minutes} minutos de espera</p>
					</div>
				)}
			/>
			<p className="docs-note">
				A composição ordena os dados; DataTable recebe o resultado. No celular,
				usa o renderer móvel.
			</p>
		</div>
	);
}
export { DataTableDemo };
