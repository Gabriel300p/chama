import { describe, expect, it } from "vitest";
import {
	attentionMinutesSchema,
	availabilityChangeSchema,
	needsAttention,
} from "./admin-settings";

describe("configurações operacionais", () => {
	it("destaca somente pendências no limite ou depois do tempo configurado", () => {
		const now = Date.parse("2026-11-16T15:00:00Z");
		const pending = {
			status: "pending" as const,
			createdAt: new Date(now - 15 * 60000).toISOString(),
		};
		expect(needsAttention(pending, 15, now - 1)).toBe(false);
		expect(needsAttention(pending, 15, now)).toBe(true);
		expect(needsAttention(pending, 15, now + 60000)).toBe(true);
		expect(needsAttention({ ...pending, status: "attended" }, 15, now)).toBe(
			false,
		);
		expect(needsAttention(pending, 30, now)).toBe(false);
	});
	it("exige motivo não vazio e limita a pausa a 500 caracteres", () => {
		for (const reason of ["", "   ", "a".repeat(501)])
			expect(
				availabilityChangeSchema.safeParse({
					storeId: "esquina",
					paused: true,
					reason,
				}).success,
			).toBe(false);
		expect(
			availabilityChangeSchema.parse({
				storeId: "esquina",
				paused: true,
				reason: "  Equipe indisponível  ",
			}),
		).toMatchObject({ reason: "Equipe indisponível" });
		expect(
			availabilityChangeSchema.safeParse({ storeId: "esquina", paused: false })
				.success,
		).toBe(true);
	});
	it("aceita apenas minutos inteiros, finitos e positivos", () => {
		for (const value of [0, -1, 1.5, Number.NaN, Infinity])
			expect(attentionMinutesSchema.safeParse(value).success).toBe(false);
		expect(attentionMinutesSchema.parse(15)).toBe(15);
	});
});
