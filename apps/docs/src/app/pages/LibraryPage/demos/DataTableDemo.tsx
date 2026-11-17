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
		<div
			className={
				'docs-component-demo border border-solid border-(--border) bg-(--card) p-6 my-5 mx-0 [&_label]:block [&_label]:text-size-sm [&_label]:font-semibold [&_select]:block [&_select]:bg-(--card) [&_select]:text-(--foreground) [&_select]:border [&_select]:border-solid [&_select]:border-(--border) [&_select]:py-2.5 [&_select]:px-3 [&_select]:rounded-md [&_select]:my-2 [&_select]:mx-0 [&_select]:min-h-11 [&_select]:max-w-full [&_.ui-input]:bg-(--card) [&_.ui-input]:text-(--foreground) [&_.ui-input]:border-(--chama-ui-border-control) [&_.ui-input[aria-invalid="true"]]:border-(--chama-ui-error) [&_input::placeholder]:text-(--muted-foreground) [&_.ui-input:focus]:border-(--docs-focus) [&_.ui-input:focus]:outline-2 [&_.ui-input:focus]:outline-solid [&_.ui-input:focus]:outline-(--docs-focus) [&_.ui-input:focus]:outline-offset-3 [&_.ui-input:focus]:shadow-none [&_:is(.feedback_p,_.loading-state,_.input-trailing)]:text-(--muted-foreground) [&_.feedback_>_svg]:text-(--central-editorial) [&_.docs-check]:flex [&_.docs-check]:items-center [&_.docs-check]:gap-2 [&_form_label]:mb-2.5 [&_form_p]:text-size-label [&_form_p]:text-(--muted-foreground) [&_form_p]:my-3 [&_form_p]:mx-0 max-600:p-4'
			}
		>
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
			<p className={"docs-note text-size-sm text-(--muted-foreground)"}>
				A composição ordena os dados; DataTable recebe o resultado. No celular,
				usa o renderer móvel.
			</p>
		</div>
	);
}
export { DataTableDemo };
