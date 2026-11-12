import { describe, expect, it } from "vitest";
import { filterRequests } from "./format";
import { requestSchema } from "./schema";
import { ChamaService, InitialSettings } from "./service";

const Input = {
	reference: "PED-INEXISTENTE",
	contactName: "Marina",
	phone: "(11) 90000-0001",
	message: "Preciso combinar um novo ponto de referência.",
};

describe("fluxo compartilhado de contatos", () => {
	it("começa vazio e publica um aviso pendente no mesmo registro", async () => {
		const service = new ChamaService(0);
		expect(service.getSnapshot().requests).toHaveLength(0);
		let notifications = 0;
		const unsubscribe = service.subscribe(() => {
			notifications += 1;
		});
		const created = await service.create(Input);
		expect(service.getSnapshot().requests[0]).toEqual(created);
		expect(created).toMatchObject({
			status: "pendente",
			attendedAt: null,
			phone: "11900000001",
			driverPhone: InitialSettings.driverPhone,
		});
		expect(created.notifiedAt).toEqual(created.createdAt);
		expect(created.driverPhone).not.toEqual(created.phone);
		expect(notifications).toBe(1);
		unsubscribe();
	});
	it("aceita referência livre incluindo zero, sem consultar pedidos", async () => {
		const created = await new ChamaService(0).create({
			...Input,
			reference: "0",
		});
		expect(created.reference).toBe("0");
	});
	it("só confirma atendimento por ação explícita e idempotente", async () => {
		const service = new ChamaService(0);
		const request = await service.create(Input);
		expect(service.getSnapshot().requests[0].status).toBe("pendente");
		await service.confirmAttendance(request.id);
		const attended = service.getSnapshot().requests[0];
		expect(attended.status).toBe("atendida");
		expect(attended.attendedAt).toBeTruthy();
		await service.confirmAttendance(request.id);
		expect(service.getSnapshot().requests[0].attendedAt).toBe(
			attended.attendedAt,
		);
	});
	it("não altera a lista ao tentar atender um contato inexistente", async () => {
		const service = new ChamaService(0);
		const before = service.getSnapshot();
		await expect(service.confirmAttendance("missing")).rejects.toThrow(
			"Não encontramos",
		);
		expect(service.getSnapshot()).toBe(before);
	});
	it("preserva registros anteriores ao configurar os próximos contatos", async () => {
		const service = new ChamaService(0);
		const first = await service.create(Input);
		await service.updateSettings({
			...InitialSettings,
			storeName: "Loja Nova",
			driverName: "Ana",
			driverPhone: "21900000000",
		});
		const second = await service.create({ ...Input, contactName: "" });
		expect(second).toMatchObject({
			storeName: "Loja Nova",
			contactName: "Loja Nova",
			driverName: "Ana",
			driverPhone: "21900000000",
			code: "CH-0002",
		});
		expect(service.getSnapshot().requests[1]).toEqual(first);
		expect(first.driverName).toBe(InitialSettings.driverName);
	});
	it("pausa sem criar registro ou aviso e permite retomar", async () => {
		const service = new ChamaService(0);
		await service.updateSettings({
			...InitialSettings,
			acceptingRequests: false,
		});
		await expect(service.create(Input)).rejects.toThrow("pausados");
		expect(service.getSnapshot().requests).toHaveLength(0);
		await service.updateSettings(InitialSettings);
		expect((await service.create(Input)).code).toBe("CH-0001");
	});
	it("combina status, busca parcial sem distinguir maiúsculas e dia local", async () => {
		const service = new ChamaService(0);
		const first = await service.create({ ...Input, reference: "ALFA" });
		await service.create({ ...Input, reference: "BETA" });
		await service.confirmAttendance(first.id);
		const requests = service.getSnapshot().requests;
		expect(
			filterRequests(requests, {
				status: "atendida",
				busca: "alf",
				periodo: "hoje",
			}),
		).toHaveLength(1);
		expect(
			filterRequests(requests, {
				status: "pendente",
				busca: "alf",
				periodo: "todos",
			}),
		).toHaveLength(0);
		expect(
			filterRequests(
				requests,
				{ status: "todos", busca: "", periodo: "hoje" },
				new Date("2000-01-01T12:00:00Z"),
			),
		).toHaveLength(0);
		expect(requests).toHaveLength(2);
	});
	it("valida formato local e mantém o estado intacto em falhas", async () => {
		const service = new ChamaService(0);
		const before = service.getSnapshot();
		await expect(service.create({ ...Input, phone: "abc" })).rejects.toThrow();
		expect(
			requestSchema.safeParse({ ...Input, reference: "  ", message: "a" })
				.success,
		).toBe(false);
		expect(service.getSnapshot()).toBe(before);
	});
	it("não deixa uma operação em voo reaparecer após reiniciar", async () => {
		const service = new ChamaService(5);
		const pending = service.create(Input);
		service.reset();
		await expect(pending).rejects.toThrow("reiniciada");
		expect(service.getSnapshot()).toEqual({
			requests: [],
			settings: InitialSettings,
		});
	});
	it("preserva snapshots imutáveis para as três visões", async () => {
		const service = new ChamaService(0);
		const before = service.getSnapshot();
		await service.create(Input);
		expect(before.requests).toHaveLength(0);
		expect(Object.isFrozen(service.getSnapshot().requests)).toBe(true);
		expect(Object.isFrozen(service.getSnapshot().requests[0])).toBe(true);
	});
});
