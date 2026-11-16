import { describe, expect, it } from "vitest";
import { DEFAULT_TABLE_PREFERENCES } from "./schema";
import {
	readTablePreferences,
	TABLE_PREFERENCES_KEY,
	writeTablePreferences,
} from "./storage";

describe("preferências locais de apresentação", () => {
	it("persiste apenas apresentação em formato versionado", () => {
		const data = new Map<string, string>();
		const storage = {
			getItem: (key: string) => data.get(key) ?? null,
			setItem: (key: string, value: string) => {
				data.set(key, value);
			},
		};
		const value = {
			...DEFAULT_TABLE_PREFERENCES,
			pageSize: 25 as const,
			density: "compact" as const,
			columns: { store: false, courier: true, waiting: false },
		};
		writeTablePreferences(storage, value);
		expect(readTablePreferences(storage)).toEqual(value);
		expect(JSON.parse(data.get(TABLE_PREFERENCES_KEY) ?? "{}")).toEqual({
			version: 1,
			table: value,
		});
	});
	it("recupera dados ausentes, corrompidos, outra versão ou armazenamento inacessível", () => {
		for (const raw of [
			null,
			"{",
			JSON.stringify({ version: 2, table: DEFAULT_TABLE_PREFERENCES }),
			JSON.stringify({
				version: 1,
				table: { ...DEFAULT_TABLE_PREFERENCES, pageSize: 500 },
			}),
		])
			expect(readTablePreferences({ getItem: () => raw })).toEqual(
				DEFAULT_TABLE_PREFERENCES,
			);
		expect(
			readTablePreferences({
				getItem: () => {
					throw new Error("Bloqueado");
				},
			}),
		).toEqual(DEFAULT_TABLE_PREFERENCES);
	});
	it("propaga falha de gravação sem simular sucesso", () => {
		expect(() =>
			writeTablePreferences(
				{
					setItem: () => {
						throw new Error("Sem espaço");
					},
				},
				DEFAULT_TABLE_PREFERENCES,
			),
		).toThrow("Sem espaço");
	});
});
