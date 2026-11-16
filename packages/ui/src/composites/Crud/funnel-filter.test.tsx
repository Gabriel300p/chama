import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { Funnel } from "./funnel-filter";

afterEach(cleanup);
function Filters({ single = false }: { single?: boolean }) {
	const [value, setValue] = useState<(string | boolean)[]>([]);
	return (
		<>
			<Funnel
				title="Situação"
				placeholder="Buscar situação"
				emptyLabel="Sem opções"
				clearLabel="Limpar situação"
				selectionMode={single ? "single" : "multiple"}
				value={value}
				onChange={setValue}
				options={[
					{ value: "pending", label: "Pendente" },
					{ value: "attended", label: "Atendido" },
					{ value: true, label: "Ativo" },
				]}
			/>
			<output aria-label="Valores escolhidos">{JSON.stringify(value)}</output>
		</>
	);
}
describe("Funnel portado da B-Boss", () => {
	it("pesquisa opções, seleciona múltiplos valores e limpa pelo popover", () => {
		render(<Filters />);
		fireEvent.click(screen.getByRole("button", { name: "Situação" }));
		fireEvent.click(screen.getByRole("option", { name: "Pendente" }));
		fireEvent.click(screen.getByRole("option", { name: "Ativo" }));
		expect(screen.getByLabelText("Valores escolhidos").textContent).toBe(
			'["pending",true]',
		);
		fireEvent.change(
			screen.getByRole("combobox", { name: "Buscar situação" }),
			{ target: { value: "inexistente" } },
		);
		expect(screen.getByText("Sem opções")).toBeDefined();
		fireEvent.change(
			screen.getByRole("combobox", { name: "Buscar situação" }),
			{ target: { value: "" } },
		);
		fireEvent.click(screen.getByRole("option", { name: "Limpar situação" }));
		expect(screen.getByLabelText("Valores escolhidos").textContent).toBe("[]");
	}, 15000);
	it("preserva o modo de seleção única e permite desmarcar a opção", () => {
		render(<Filters single />);
		fireEvent.click(screen.getByRole("button", { name: "Situação" }));
		fireEvent.click(screen.getByRole("option", { name: "Pendente" }));
		fireEvent.click(screen.getByRole("option", { name: "Atendido" }));
		expect(screen.getByLabelText("Valores escolhidos").textContent).toBe(
			'["attended"]',
		);
		fireEvent.click(screen.getByRole("option", { name: "Atendido" }));
		expect(screen.getByLabelText("Valores escolhidos").textContent).toBe("[]");
	});
});
