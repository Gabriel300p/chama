import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DataTable } from "./DataTable";
import type { DataTableProps } from "./types";

const rows = [{ id: "1", reference: "1042", message: "Portaria lateral" }];
const columns: DataTableProps<(typeof rows)[0]>["columns"] = [
	{ id: "reference", accessorKey: "reference", header: "Pedido" },
	{
		id: "message",
		accessorKey: "message",
		header: "Mensagem",
		enableSorting: false,
	},
];
afterEach(cleanup);
describe("Contrato compartilhado da tabela", () => {
	it("continua aceitando a API iniciada no admin sem propriedades de visibilidade", () => {
		const sort = vi.fn();
		render(
			<DataTable
				columns={columns}
				data={rows}
				caption="Contatos"
				sorting={[]}
				onSortingChange={sort}
				getRowId={(row) => row.id}
				renderMobile={(row) => <p>Pedido {row.reference}</p>}
			/>,
		);
		expect(
			screen.getByRole("columnheader", { name: "Mensagem" }),
		).toBeDefined();
		fireEvent.click(screen.getByRole("button", { name: "Pedido" }));
		expect(sort).toHaveBeenCalledOnce();
	});
	it("respeita colunas controladas e informa a ordenação aos leitores de tela", () => {
		render(
			<DataTable
				columns={columns}
				data={rows}
				caption="Contatos"
				sorting={[{ id: "reference", desc: true }]}
				onSortingChange={vi.fn()}
				columnVisibility={{ message: false }}
				getRowId={(row) => row.id}
				renderMobile={(row) => <p>Pedido {row.reference}</p>}
			/>,
		);
		expect(screen.queryByRole("columnheader", { name: "Mensagem" })).toBeNull();
		expect(
			screen
				.getByRole("columnheader", { name: "Pedido" })
				.getAttribute("aria-sort"),
		).toBe("descending");
	});
});
