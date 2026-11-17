import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("theme-aware utility composition", () => {
	it("keeps font size and leading when a consumer changes only text color", () => {
		expect(
			cn("text-size-caption leading-relaxed text-red-500", "text-blue-500"),
		).toBe("text-size-caption leading-relaxed text-blue-500");
	});
	it("lets consumers replace font size without resetting leading", () => {
		expect(cn("text-size-[13px] leading-tight", "text-size-base")).toBe(
			"leading-tight text-size-base",
		);
	});
	it("keeps semantic weight independent of font family", () => {
		expect(cn("font-display font-medium", "font-brand-heading")).toBe(
			"font-display font-brand-heading",
		);
	});
});
