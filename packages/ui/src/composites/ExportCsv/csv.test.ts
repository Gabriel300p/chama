import { describe, expect, it } from "vitest";
import { serializeCsv } from "./csv";

const columns = [
	{ id: "text", label: "Mensagem", value: (text: string) => text },
];
describe("Exportação CSV", () => {
	it("preserva acentos, separador, aspas e quebras de linha", () => {
		expect(serializeCsv(['Olá; "portaria"\nEntrada lateral'], columns)).toBe(
			'\uFEFF"Mensagem"\r\n"Olá; ""portaria""\nEntrada lateral"\r\n',
		);
	});
	it.each([
		"=SUM(A1)",
		"+1+1",
		"-1+1",
		"@SUM(A1)",
		"\t=1",
		" \r+2",
	])("trata fórmulas em texto: %s", (value) => {
		expect(serializeCsv([value], columns)).toContain(`"'${value}"`);
	});
	it("não altera texto comum ou telefones já formatados", () => {
		expect(serializeCsv(["Pedido 1042", "(11) 90000-0001"], columns)).toContain(
			'"Pedido 1042"\r\n"(11) 90000-0001"',
		);
	});
});
