import { describe, expect, it } from "vitest";
import { DEFAULT_TABLE_PREFERENCES } from "../../../shared/preferences/schema";
import { resolveContactFilters } from "./resolve-filters";

describe("quantidade da consulta e preferência salva", () => {
	it("aplica a preferência na ausência de parâmetro e preserva links explícitos", () => {
		const preferences = { ...DEFAULT_TABLE_PREFERENCES, pageSize: 25 as const };
		expect(resolveContactFilters({}, preferences).pageSize).toBe(25);
		expect(
			resolveContactFilters({ pageSize: "10" }, preferences).pageSize,
		).toBe(10);
		expect(
			resolveContactFilters({ pageSize: "50" }, preferences).pageSize,
		).toBe(50);
		expect(
			resolveContactFilters({ pageSize: "999" }, preferences).pageSize,
		).toBe(25);
	});
});
