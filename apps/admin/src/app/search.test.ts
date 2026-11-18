import { describe, expect, it } from "vitest";
import { AdminSearchSchema } from "./search";

describe("seleção explícita do cenário de contatos", () => {
	it("mantém a entrada normal na API compartilhada e só aceita cenários conhecidos", () => {
		expect(AdminSearchSchema.parse({}).scenario).toBeUndefined();
		expect(
			AdminSearchSchema.parse({ scenario: "qualquer" }).scenario,
		).toBeUndefined();
		expect(AdminSearchSchema.parse({ scenario: "normal" }).scenario).toBe(
			"normal",
		);
		expect(AdminSearchSchema.parse({ scenario: "error" }).scenario).toBe(
			"error",
		);
	});
});

// O dashboard escolhe seu padrão; as consultas mantêm seus próprios schemas.
it("preserva a ausência de período e os links de período explícito", () => {
	expect(AdminSearchSchema.parse({}).period).toBeUndefined();
	expect(AdminSearchSchema.parse({ period: "today" }).period).toBe("today");
	expect(AdminSearchSchema.parse({ period: "30d" }).period).toBe("30d");
});
