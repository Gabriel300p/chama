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
