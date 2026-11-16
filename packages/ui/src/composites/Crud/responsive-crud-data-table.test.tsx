import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ResponsiveCrudDataTable } from "./responsive-crud-data-table";

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
});
it("monta somente a apresentação ativa e reage ao breakpoint sem perder seleção", () => {
	let desktop = true;

	class TestMedia extends EventTarget implements MediaQueryList {
		media = "(min-width: 768px)";
		get matches() {
			return desktop;
		}
		onchange: MediaQueryList["onchange"] = null;
		addListener() {}
		removeListener() {}
	}
	const media = new TestMedia();
	const remove = vi.spyOn(media, "removeEventListener");
	vi.spyOn(window, "matchMedia").mockReturnValue(media);

	const mobile = vi.fn(() => ({ title: "Versão móvel", detailItems: [] }));
	render(
		<ResponsiveCrudDataTable
			columns={[
				{ accessorKey: "id", header: "Cadastro", cell: () => "Versão desktop" },
			]}
			data={[{ id: "1" }]}
			getRowId={(row) => row.id}
			renderMobileCard={mobile}
			rowSelection={{ "1": true }}
			paginationLabels={{
				items: "cadastros",
				rowsPerPage: "Por página",
				previous: "Anterior",
				next: "Próxima",
				page: (current, total) => `${current} de ${total}`,
			}}
			mobileLabels={{
				collapseAll: "Recolher",
				expandAll: "Expandir",
				collapseRow: "Recolher linha",
				expandRow: "Expandir linha",
				deselectAll: "Desmarcar todos",
				selectAll: "Selecionar todos",
				selectRow: "Selecionar cadastro",
				selectedOfTotal: (selected, total) => `${selected}/${total}`,
				totalSummary: (total) => String(total),
			}}
		/>,
	);
	expect(screen.getByText("Versão desktop")).toBeDefined();
	expect(mobile).not.toHaveBeenCalled();
	act(() => {
		desktop = false;
		media.dispatchEvent(new Event("change"));
	});
	expect(screen.queryByText("Versão desktop")).toBeNull();
	expect(screen.getByText("Versão móvel")).toBeDefined();
	expect(screen.getByText("1/1")).toBeDefined();
	act(() => {
		desktop = true;
		media.dispatchEvent(new Event("change"));
	});
	expect(screen.queryByText("Versão móvel")).toBeNull();
	expect(screen.getByText("Versão desktop")).toBeDefined();
	cleanup();
	expect(remove).toHaveBeenCalledWith("change", expect.any(Function));
});
