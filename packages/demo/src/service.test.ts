import { requestSchema } from "@chama/domain";
import { describe, expect, it } from "vitest";
import { LocalContactService } from "./service";

const Data = {
	reference: "0",
	phone: "(11) 90000-0001",
	message: "Combinar o acesso à loja.",
	contactName: "Marina",
};
describe("Serviço local da revisão", () => {
	it("mantém runtimes independentes e retorna cópias dos registros", async () => {
		const a = new LocalContactService("empty");
		const b = new LocalContactService("empty");
		await a.create("esquina", Data, "one");
		expect(await b.list()).toHaveLength(0);
		const rows = await a.list();
		rows[0].message = "alterado";
		expect((await a.list())[0].message).toBe(Data.message);
	});
	it("aceita referência zero, normaliza telefone e reconhece retry", async () => {
		const service = new LocalContactService("empty");
		const first = await service.create("esquina", Data, "one");
		const second = await service.create("esquina", Data, "one");
		expect(first.id).toBe(second.id);
		expect(first.reference).toBe("0");
		expect(first.phone).toBe("11900000001");
		expect(await service.list()).toHaveLength(1);
	});
	it("distingue reenvio consciente de duplicidade pendente", async () => {
		const service = new LocalContactService("empty");
		await service.create("esquina", Data, "one");
		await expect(service.create("esquina", Data, "two")).rejects.toThrow(
			"aguardando",
		);
		await service.create("esquina", Data, "two", true);
		expect(await service.list()).toHaveLength(2);
	});
	it("confirma somente no vínculo correto e não repete evento", async () => {
		const service = new LocalContactService("empty");
		const contact = await service.create("esquina", Data, "one");
		await expect(service.confirm(contact.id, "luana")).rejects.toThrow();
		const first = await service.confirm(contact.id, "rafael");
		const second = await service.confirm(contact.id, "rafael");
		expect(second.events).toHaveLength(3);
		expect(second.attendedAt).toBe(first.attendedAt);
	});
	it("falha não altera registros e permite recuperar", async () => {
		const service = new LocalContactService("empty");
		service.failNext();
		await expect(service.create("esquina", Data, "one")).rejects.toThrow();
		expect(await service.list()).toHaveLength(0);
		await service.create("esquina", Data, "one");
		expect(await service.list()).toHaveLength(1);
	});
	it("valida preenchimento sem consultar existência de pedido", () => {
		expect(
			requestSchema.safeParse({ ...Data, reference: "PEDIDO-QUE-NAO-EXISTE" })
				.success,
		).toBe(true);
		expect(requestSchema.safeParse({ ...Data, reference: "" }).success).toBe(
			false,
		);
		expect(
			requestSchema.safeParse({ ...Data, phone: "telefone" }).success,
		).toBe(false);
	});
});
