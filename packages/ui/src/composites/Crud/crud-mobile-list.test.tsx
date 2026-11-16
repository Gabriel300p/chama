import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { CrudMobileList } from "./crud-mobile-list";

afterEach(cleanup);
it("usa o cartão original com expansão individual e global", () => {
	render(
		<CrudMobileList
			data={[{ id: "1" }]}
			getRowId={(row) => row.id}
			isBulkSelectionEnabled={false}
			renderCard={() => ({
				title: "Pedido 1042",
				preview: "Resumo",
				detailItems: [
					{ id: "message", label: "Mensagem", value: "Texto completo" },
				],
			})}
			labels={{
				listLabel: "Histórico móvel",
				collapseAll: "Recolher todos",
				expandAll: "Expandir todos",
				expandRow: "Expandir detalhes",
				collapseRow: "Recolher detalhes",
				selectAll: "Selecionar todos",
				deselectAll: "Desmarcar todos",
				selectRow: "Selecionar contato",
				selectedOfTotal: (count, total) => `${count}/${total}`,
				totalSummary: (total) => `${total} contatos`,
			}}
		/>,
	);
	expect(screen.queryByText("Texto completo")).toBeNull();
	fireEvent.click(screen.getByRole("button", { name: "Expandir detalhes" }));
	expect(screen.getByText("Texto completo")).toBeDefined();
	fireEvent.click(screen.getByRole("switch", { name: "Recolher todos" }));
	expect(screen.queryByText("Texto completo")).toBeNull();
	expect(screen.queryByRole("checkbox")).toBeNull();
});
