import { describe, expect, it } from "vitest";
import { formatBrasiliaDate, formatBrasiliaTime } from "./time";

describe("horários de Brasília", () => {
	it("converte o instante UTC para Brasília, incluindo a virada da data", () => {
		expect(formatBrasiliaTime("2026-11-16T01:13:00Z")).toBe("22:13");
		expect(formatBrasiliaDate("2026-11-16T01:13:00Z")).toBe("15/11");
		expect(formatBrasiliaTime("2026-11-16T03:00:00Z")).toBe("00:00");
		expect(formatBrasiliaDate("2026-11-16T03:00:00Z")).toBe("16/11");
	});
	it("mantém a mesma hora para timestamps equivalentes e não inventa valores ausentes", () => {
		expect(formatBrasiliaTime("2026-11-16T09:21:00-03:00")).toBe("09:21");
		expect(formatBrasiliaTime("2026-11-16T12:21:00Z")).toBe("09:21");
		expect(formatBrasiliaTime("inválido")).toBe("—");
		expect(formatBrasiliaDate("inválido")).toBe("—");
	});
});
