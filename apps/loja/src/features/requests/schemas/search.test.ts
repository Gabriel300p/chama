import { Participants } from "@chama/domain";
import { describe, expect, it } from "vitest";
import { RequesterSearchSchema } from "./search";

describe("participantes da Loja", () => {
	it("abre as três lojas e mantém o padrão para um vínculo desconhecido", () => {
		for (const { id } of Participants) {
			expect(RequesterSearchSchema.parse({ participant: id }).participant).toBe(
				id,
			);
		}
		for (const participant of ["desconhecida", "buzina", "patties"]) {
			expect(RequesterSearchSchema.parse({ participant }).participant).toBe(
				"esquina",
			);
		}
	});
});
