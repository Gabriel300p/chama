import type { AddressInfo } from "node:net";
import { ContactServiceError } from "@chama/domain";
import { ContactStore } from "@chama/mock";
import { HttpContactService } from "@chama/transport";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createContactServer } from "./server";

const apps: ReturnType<typeof createContactServer>[] = [];
afterEach(async () => {
	await Promise.all(apps.splice(0).map((app) => app.close()));
});
async function setup(maxStreams?: number) {
	const app = createContactServer({
		store: new ContactStore([]),
		heartbeatMs: 20,
		maxStreams,
	});
	apps.push(app);
	await new Promise<void>((resolve) =>
		app.server.listen(0, "127.0.0.1", resolve),
	);
	const base = `http://127.0.0.1:${(app.server.address() as AddressInfo).port}/api`;
	return { app, base, client: new HttpContactService(base) };
}
const data = {
	reference: "0",
	contactName: "Marina",
	phone: "(11) 90000-0001",
	message: "Combinar o acesso à loja.",
};
describe("API compartilhada e contrato HTTP", () => {
	it("limita conexões SSE e libera capacidade após desconexão", async () => {
		const { base } = await setup(1);
		const controller = new AbortController();
		const first = await apiFetch(`${base}/events`, {
			signal: controller.signal,
		});
		expect(first.status).toBe(200);
		const overflow = await apiFetch(`${base}/events`);
		expect(overflow.status).toBe(503);
		expect(overflow.headers.get("retry-after")).toBe("5");
		expect(overflow.headers.get("cache-control")).toBe("no-store");
		expect(await overflow.json()).toMatchObject({ code: "unavailable" });
		expect((await apiFetch(`${base}/health`)).status).toBe(200);
		controller.abort();
		await first.body?.cancel().catch(() => {});
		await vi.waitFor(async () => {
			const retry = await apiFetch(`${base}/events`);
			await retry.body?.cancel();
			expect(retry.status).toBe(200);
		});
	});
	it("preserva as três lojas originais e rejeita lojas retiradas", async () => {
		const { client } = await setup();
		await client.list();
		await client.reset("examples");
		const contacts = await client.list();
		expect(new Set(contacts.map((c) => c.store))).toEqual(
			new Set(["Z Deli", "Holy Burger", "Osnir Hamburger"]),
		);
		expect(contacts).toHaveLength(60);
		expect(contacts.every((contact) => contact.courierId === "rafael")).toBe(
			true,
		);
		for (const storeId of ["buzina", "patties"]) {
			await expect(client.create(storeId, data, storeId)).rejects.toMatchObject(
				{ code: "not_found" },
			);
		}
		const created = await client.create("jardim", data, "third-store");
		expect(created).toMatchObject({
			store: "Osnir Hamburger",
			courier: "Gabriel",
		});
		expect(
			(
				await client.recordReturn(created.id, {
					courierId: created.courierId,
					outcome: "contact_made",
					comment: "",
					expectedVersion: created.version,
					sessionId: created.operationSessionId,
					operationId: "final",
				})
			).contact.status,
		).toBe("attended");
	});
	it("compartilha registros entre clientes, valida vínculo e confirma uma única vez", async () => {
		const { base, client } = await setup();
		const courier = new HttpContactService(base);
		const admin = new HttpContactService(base);
		expect(await client.list()).toEqual([]);
		const contact = await client.create("esquina", data, "one");
		expect((await courier.list())[0].id).toBe(contact.id);
		expect((await admin.list())[0].phone).toBe("11900000001");
		const input = {
			courierId: "rafael",
			outcome: "contact_made" as const,
			comment: "",
			expectedVersion: contact.version,
			sessionId: contact.operationSessionId,
			operationId: "return",
		};
		await expect(
			courier.recordReturn(contact.id, { ...input, courierId: "luana" }),
		).rejects.toMatchObject({
			code: "not_found",
		});
		const first = await courier.recordReturn(contact.id, input);
		const second = await courier.recordReturn(contact.id, input);
		expect(second.contact.events).toHaveLength(3);
		expect(second.contact.attendedAt).toBe(first.contact.attendedAt);
		expect((await client.list())[0].status).toBe("attended");
	});
	it("reconhece reenvios concorrentes e preserva o contato duplicado no erro HTTP", async () => {
		const { client } = await setup();
		await client.list();
		const contacts = await Promise.all([
			client.create("esquina", data, "same"),
			client.create("esquina", data, "same"),
		]);
		expect(contacts[0].id).toBe(contacts[1].id);
		expect(await client.list()).toHaveLength(1);
		try {
			await client.create("esquina", data, "second");
			expect.fail("deveria rejeitar duplicidade");
		} catch (error) {
			expect(error).toBeInstanceOf(ContactServiceError);
			expect(error).toMatchObject({
				code: "duplicate",
				existingId: contacts[0].id,
			});
		}
		await expect(
			client.create("esquina", { ...data, message: "Outra mensagem" }, "same"),
		).rejects.toMatchObject({ code: "operation_conflict" });
		await client.create("esquina", data, "second", true);
		expect(await client.list()).toHaveLength(2);
	});
	it("rejeita dados inválidos e origens externas sem alterar a coleção", async () => {
		const { base, app } = await setup();
		const invalid = await apiFetch(`${base}/contacts`, {
			method: "POST",
			headers: { "Content-Type": "application/json", "X-Chama-Protocol": "2" },
			body: JSON.stringify({ ...data, sessionId: app.store.sessionId }),
		});
		expect(invalid.status).toBe(400);
		const forbidden = await apiFetch(`${base}/demo/reset`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"X-Chama-Protocol": "2",
				Origin: "https://outro.example",
			},
			body: JSON.stringify({ mode: "empty", sessionId: app.store.sessionId }),
		});
		expect(forbidden.status).toBe(403);
		expect(app.store.list()).toEqual([]);
	});
	it("rejeita tentativas antigas após reinício e restaura um único conjunto de exemplos", async () => {
		const { base, client, app } = await setup();
		await client.list();
		const oldSession = app.store.sessionId;
		await client.create("esquina", data, "one");
		await client.reset("empty");
		const late = await apiFetch(`${base}/contacts`, {
			method: "POST",
			headers: { "Content-Type": "application/json", "X-Chama-Protocol": "2" },
			body: JSON.stringify({
				sessionId: oldSession,
				storeId: "esquina",
				data,
				operationId: "late",
			}),
		});
		expect(late.status).toBe(409);
		expect(await late.json()).toMatchObject({ code: "session_changed" });
		expect(await client.list()).toEqual([]);
		await client.reset("examples");
		expect(await client.list()).toHaveLength(60);
	});
	it("emite eventos somente após alterações e entrega o estado atual ao reconectar", async () => {
		const { base, client } = await setup();
		const controller = new AbortController();
		const response = await apiFetch(`${base}/events`, {
			signal: controller.signal,
		});
		expect(response.headers.get("content-type")).toBe("text/event-stream");
		const reader = response.body?.getReader();
		if (!reader) throw new Error("SSE sem corpo");
		const initial = new TextDecoder().decode((await reader.read()).value);
		expect(initial).toContain("event: changed");
		await client.list();
		await client.create("central", data, "one");
		let changed = "";
		while (!changed.includes('"revision":1'))
			changed += new TextDecoder().decode((await reader.read()).value);
		expect(changed).toContain('"revision":1');
		controller.abort();
		await reader.cancel().catch(() => {});
		const reconnectController = new AbortController();
		const reconnect = await apiFetch(`${base}/events`, {
			signal: reconnectController.signal,
		});
		const reconnectReader = reconnect.body?.getReader();
		if (!reconnectReader) throw new Error("SSE sem corpo");
		expect(
			new TextDecoder().decode((await reconnectReader.read()).value),
		).toContain('"revision":1');
		reconnectController.abort();
		await reconnectReader.cancel().catch(() => {});
	});
});

function apiFetch(input: string | URL | Request, init?: RequestInit) {
	return fetch(input, {
		...init,
		headers: { "X-Chama-Protocol": "2", ...init?.headers },
	});
}
