import { describe, expect, it } from "vitest";
import { resolveContactFilters } from "./resolve-filters";

describe("quantidade da consulta", () => {
	it("usa dez linhas sem parâmetro e preserva tamanhos explícitos válidos", () => {
		expect(resolveContactFilters({}).pageSize).toBe(10);
		expect(resolveContactFilters({ pageSize: "25" }).pageSize).toBe(25);
		expect(resolveContactFilters({ pageSize: "50" }).pageSize).toBe(50);
		expect(resolveContactFilters({ pageSize: "999" }).pageSize).toBe(10);
	});
});

it("recupera links de reabertura no novo Status sem perder consultas históricas encerradas", () => {
	expect(resolveContactFilters({ reopened: "yes" })).toMatchObject({
		status: "reopened",
		reopened: "all",
	});
	expect(
		resolveContactFilters({ reopened: "yes", status: "pending" }),
	).toMatchObject({ status: "reopened", reopened: "all" });
	expect(
		resolveContactFilters({ reopened: "yes", status: "closed" }),
	).toMatchObject({ status: "closed", reopened: "yes" });
});
