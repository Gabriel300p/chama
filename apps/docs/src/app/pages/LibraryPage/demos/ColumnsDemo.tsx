import {
	ColumnVisibility,
	type VisibleColumn,
} from "@chama/ui/column-visibility";
import { useState } from "react";

const defaults: VisibleColumn[] = [
	{ id: "reference", label: "Referência", visible: true, required: true },
	{ id: "message", label: "Mensagem", visible: true },
	{ id: "time", label: "Espera", visible: false },
];
function ColumnsDemo() {
	const [columns, setColumns] = useState(defaults);
	return (
		<div
			className={
				'docs-component-demo border border-solid border-(--border) bg-(--card) p-6 my-5 mx-0 [&_label]:block [&_label]:text-size-sm [&_label]:font-semibold [&_select]:block [&_select]:bg-(--card) [&_select]:text-(--foreground) [&_select]:border [&_select]:border-solid [&_select]:border-(--border) [&_select]:py-2.5 [&_select]:px-3 [&_select]:rounded-md [&_select]:my-2 [&_select]:mx-0 [&_select]:min-h-11 [&_select]:max-w-full [&_.ui-input]:bg-(--card) [&_.ui-input]:text-(--foreground) [&_.ui-input]:border-(--chama-ui-border-control) [&_.ui-input[aria-invalid="true"]]:border-(--chama-ui-error) [&_input::placeholder]:text-(--muted-foreground) [&_.ui-input:focus]:border-(--docs-focus) [&_.ui-input:focus]:outline-2 [&_.ui-input:focus]:outline-solid [&_.ui-input:focus]:outline-(--docs-focus) [&_.ui-input:focus]:outline-offset-3 [&_.ui-input:focus]:shadow-none [&_:is(.feedback_p,_.loading-state,_.input-trailing)]:text-(--muted-foreground) [&_.feedback_>_svg]:text-(--central-editorial) [&_.docs-check]:flex [&_.docs-check]:items-center [&_.docs-check]:gap-2 [&_form_label]:mb-2.5 [&_form_p]:text-size-label [&_form_p]:text-(--muted-foreground) [&_form_p]:my-3 [&_form_p]:mx-0 max-600:p-4'
			}
		>
			<ColumnVisibility
				modal={false}
				columns={columns}
				onChange={(id, visible) =>
					setColumns((current) =>
						current.map((column) =>
							column.id === id ? { ...column, visible } : column,
						),
					)
				}
				onReset={() => setColumns(defaults)}
			/>
			<output aria-live="polite">
				Colunas visíveis:{" "}
				{columns
					.filter((column) => column.visible)
					.map((column) => column.label)
					.join(", ")}
				.
			</output>
		</div>
	);
}
export { ColumnsDemo };
