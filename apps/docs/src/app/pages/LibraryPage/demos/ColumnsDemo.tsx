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
		<div className="docs-component-demo">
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
