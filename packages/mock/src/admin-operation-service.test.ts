import { describe, expect, it } from "vitest";
import { LocalAdminOperationService } from "./admin-operation-service";
import { seedContacts } from "./fixtures";
import { ContactStore } from "./store";

describe("mock de operação exclusivo do Admin", () => {
	it("inicia disponível, isola lojas e remove o motivo ao retomar", async () => {
		const service = new LocalAdminOperationService();
		expect(await service.read()).toMatchObject({
			attentionMinutes: 15,
			stores: [
				{ storeId: "esquina", paused: false, reason: null },
				{ storeId: "central", paused: false, reason: null },
				{ storeId: "jardim", paused: false, reason: null },
				{ storeId: "buzina", paused: false, reason: null },
				{ storeId: "patties", paused: false, reason: null },
			],
		});
		await service.setAvailability({
			storeId: "esquina",
			paused: true,
			reason: "  Pausa da equipe ",
		});
		expect((await service.read()).stores).toEqual([
			{ storeId: "esquina", paused: true, reason: "Pausa da equipe" },
			{ storeId: "central", paused: false, reason: null },
			{ storeId: "jardim", paused: false, reason: null },
			{ storeId: "buzina", paused: false, reason: null },
			{ storeId: "patties", paused: false, reason: null },
		]);
		expect(
			await service.setAvailability({ storeId: "esquina", paused: false }),
		).toEqual({ storeId: "esquina", paused: false, reason: null });
	});
	it("mantém o estado quando salvar falha e permite nova tentativa", async () => {
		const service = new LocalAdminOperationService("save-error");
		const change = {
			storeId: "esquina",
			paused: true as const,
			reason: "Equipe indisponível",
		};
		await expect(service.setAvailability(change)).rejects.toThrow(
			"Não foi possível salvar",
		);
		expect((await service.read()).stores[0].paused).toBe(false);
		expect(await service.setAvailability(change)).toMatchObject({
			paused: true,
		});
	});
	it("isola instâncias e entrega cópias dos dados", async () => {
		const first = new LocalAdminOperationService();
		const state = await first.read();
		state.stores[0].paused = true;
		expect((await first.read()).stores[0].paused).toBe(false);
		await first.setAttentionMinutes(30);
		expect(
			(await new LocalAdminOperationService().read()).attentionMinutes,
		).toBe(15);
	});
	it("não perde alterações concorrentes em lojas distintas", async () => {
		const service = new LocalAdminOperationService();
		await Promise.all([
			service.setAvailability({
				storeId: "esquina",
				paused: true,
				reason: "A",
			}),
			service.setAvailability({
				storeId: "central",
				paused: true,
				reason: "B",
			}),
			service.setAttentionMinutes(20),
		]);
		expect(await service.read()).toMatchObject({
			attentionMinutes: 20,
			stores: [
				{ paused: true, reason: "A" },
				{ paused: true, reason: "B" },
				{ paused: false, reason: null },
				{ paused: false, reason: null },
				{ paused: false, reason: null },
			],
		});
	});
	it("recupera falha de leitura e rejeita valores ou loja inválidos", async () => {
		const service = new LocalAdminOperationService("read-error");
		await expect(service.read()).rejects.toThrow("carregar");
		expect((await service.read()).attentionMinutes).toBe(15);
		await expect(service.setAttentionMinutes(0)).rejects.toThrow();
		await expect(
			service.setAvailability({ storeId: "outra", paused: false }),
		).rejects.toThrow("Loja não encontrada");
	});
	it("não altera contatos existentes nem bloqueia o serviço de contatos", async () => {
		const contacts = new ContactStore(seedContacts());
		const before = await contacts.list();
		await new LocalAdminOperationService().setAvailability({
			storeId: "esquina",
			paused: true,
			reason: "Pausa local",
		});
		expect(await contacts.list()).toEqual(before);
	});
});
