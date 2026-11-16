import { describe, expect, it } from "vitest";
import { contactsSearch, entitySearch } from "./navigation";

describe("navegação entre recortes do Admin", () => {
	const raw = {
		scenario: "long",
		settingsScenario: "slow",
		period: "30d",
		search: "antigo",
		page: 9,
		hidden: "status",
		store: "outra",
		courier: "outro",
	};
	it("preserva runtime e aplica o destino, removendo filtros anteriores", () => {
		expect(
			contactsSearch(raw, { period: "7d", status: "attended" }),
		).toMatchObject({
			scenario: "long",
			settingsScenario: "slow",
			period: "7d",
			status: "attended",
			page: 1,
			sort: "createdAt",
			direction: "desc",
			search: "",
			store: "all",
			courier: "all",
			hidden: "",
		});
	});
	it("abre todas as pendências antigas e filtra cadastro por ID exato", () => {
		expect(
			contactsSearch(raw, {
				period: "all",
				status: "pending",
				direction: "asc",
			}),
		).toMatchObject({ period: "all", status: "pending", direction: "asc" });
		expect(
			contactsSearch(raw, { period: "7d", store: "esquina" }),
		).toMatchObject({ store: "esquina", courier: "all", status: "all" });
		expect(entitySearch(raw, "couriers", "rafael")).toMatchObject({
			courier: "rafael",
			store: "all",
			period: "30d",
			page: 1,
			search: "",
			sort: "name",
		});
	});
});
