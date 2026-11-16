import type { AddressInfo } from "node:net";
import { afterEach, describe, expect, it } from "vitest";
import { createContactServer } from "./server";

const apps: ReturnType<typeof createContactServer>[] = [];
afterEach(async () => {
	await Promise.all(apps.splice(0).map((app) => app.close()));
});
async function setup(
	options: Partial<Parameters<typeof createContactServer>[0]> = {},
) {
	const app = createContactServer({ publicMode: true, ...options });
	apps.push(app);
	await new Promise<void>((resolve) =>
		app.server.listen(0, "127.0.0.1", resolve),
	);
	const base = `http://127.0.0.1:${(app.server.address() as AddressInfo).port}/api`;
	const request = async (path: string, cookie?: string, input?: unknown) =>
		fetch(base + path, {
			method: input === undefined ? "GET" : "POST",
			headers: {
				...(cookie ? { Cookie: cookie } : {}),
				...(input === undefined ? {} : { "Content-Type": "application/json" }),
			},
			body: input === undefined ? undefined : JSON.stringify(input),
		});
	const start = async (cookie?: string) => {
		const response = await request("/demo/session", cookie, {});
		return {
			cookie: response.headers.get("set-cookie")?.split(";")[0] ?? "",
			info: (await response.json()) as { sessionId: string; revision: number },
			response,
		};
	};
	return { app, request, start, base };
}
const data = {
	reference: "PUBLIC",
	phone: "11900000001",
	contactName: "QA",
	message: "Combinar o acesso",
};
describe("Sessões públicas isoladas", () => {
	it("recupera a sessão pelo cookie e isola contatos e reinícios de outro visitante", async () => {
		const { start, request } = await setup();
		const a = await start();
		const b = await start();
		expect(a.cookie).not.toBe(b.cookie);
		expect(a.response.headers.get("set-cookie")).toContain(
			"HttpOnly; SameSite=Lax",
		);
		expect(a.response.headers.get("set-cookie")).toContain("Secure");
		expect((await start(a.cookie)).info.sessionId).toBe(a.info.sessionId);
		await request("/demo/reset", a.cookie, {
			sessionId: a.info.sessionId,
			mode: "empty",
		});
		const fresh = (await (await request("/contacts", a.cookie)).json()) as {
			sessionId: string;
			contacts: unknown[];
		};
		const created = await request("/contacts", a.cookie, {
			sessionId: fresh.sessionId,
			storeId: "esquina",
			data,
			operationId: "one",
		});
		expect(created.status).toBe(201);
		const own = (await (await request("/contacts", a.cookie)).json()) as {
			contacts: { reference: string }[];
		};
		const other = (await (await request("/contacts", b.cookie)).json()) as {
			sessionId: string;
			contacts: { reference: string }[];
		};
		expect(own.contacts).toHaveLength(1);
		expect(other.sessionId).toBe(b.info.sessionId);
		expect(other.contacts.some((row) => row.reference === data.reference)).toBe(
			false,
		);
	});
	it("expira salas sem recriar estado por uma leitura ou tentativa antiga", async () => {
		let clock = 0;
		const { start, request } = await setup({ idleMs: 100, now: () => clock });
		const a = await start();
		clock = 101;
		expect((await request("/contacts", a.cookie)).status).toBe(410);
		expect(
			(
				await request("/contacts", a.cookie, {
					sessionId: a.info.sessionId,
					storeId: "esquina",
					data,
					operationId: "late",
				})
			).status,
		).toBe(410);
		const next = await start(a.cookie);
		expect(next.cookie).not.toBe(a.cookie);
		expect(next.info.sessionId).not.toBe(a.info.sessionId);
	});
	it("limita salas e contatos sem perder a idempotência no limite", async () => {
		const { start, request } = await setup({ maxRooms: 1, maxContacts: 1 });
		const a = await start();
		expect((await start()).response.status).toBe(429);
		const reset = await request("/demo/reset", a.cookie, {
			sessionId: a.info.sessionId,
			mode: "empty",
		});
		const fresh = (await reset.json()) as { sessionId: string };
		const input = {
			sessionId: fresh.sessionId,
			storeId: "esquina",
			data,
			operationId: "one",
		};
		expect((await request("/contacts", a.cookie, input)).status).toBe(201);
		expect((await request("/contacts", a.cookie, input)).status).toBe(201);
		expect(
			(
				await request("/contacts", a.cookie, {
					...input,
					data: { ...data, reference: "second" },
					operationId: "two",
				})
			).status,
		).toBe(429);
	});
	it("mantém SSE separado e encerra a conexão ao expirar", async () => {
		let clock = 0;
		const { start, base } = await setup({
			idleMs: 100,
			now: () => clock,
			heartbeatMs: 20,
		});
		const a = await start();
		const b = await start();
		const controller = new AbortController();
		const response = await fetch(`${base}/events`, {
			headers: { Cookie: a.cookie },
			signal: controller.signal,
		});
		const reader = response.body?.getReader();
		if (!reader) throw new Error("Sem stream");
		const first = new TextDecoder().decode((await reader.read()).value);
		expect(first).toContain(a.info.sessionId);
		expect(first).not.toContain(b.info.sessionId);
		clock = 101;
		let tail = "";
		for (;;) {
			const part = await reader.read();
			if (part.done) break;
			tail += new TextDecoder().decode(part.value);
		}
		expect(tail).toContain("event: expired");
		controller.abort();
	});
});

describe("Configurações operacionais por visitante", () => {
	it("pausa novos envios só na loja e sala escolhidas; conserva confirmações e idempotência", async () => {
		const { start, request } = await setup();
		const a = await start();
		const b = await start();
		const input = {
			sessionId: a.info.sessionId,
			storeId: "esquina",
			data,
			operationId: "accepted",
		};
		const first = (await (
			await request("/contacts", a.cookie, input)
		).json()) as { contact: { id: string } };
		const before = await (await request("/contacts", a.cookie)).json();
		const pause = await request("/settings/availability", a.cookie, {
			sessionId: a.info.sessionId,
			storeId: "esquina",
			paused: true,
			reason: "Intervalo",
		});
		expect(pause.status).toBe(200);
		const blocked = await request("/contacts", a.cookie, {
			...input,
			operationId: "blocked",
			data: { ...data, reference: "BLOCKED" },
		});
		expect(blocked.status).toBe(400);
		expect(await blocked.json()).toMatchObject({
			code: "paused",
			message: expect.stringContaining("Intervalo"),
		});
		const repeated = await request("/contacts", a.cookie, input);
		expect(repeated.status).toBe(201);
		expect(await repeated.json()).toMatchObject({
			contact: { id: first.contact.id },
		});
		expect(
			(await (await request("/contacts", a.cookie)).json()).contacts,
		).toEqual(before.contacts);
		expect(
			(
				await request("/contacts", b.cookie, {
					...input,
					sessionId: b.info.sessionId,
				})
			).status,
		).toBe(201);
		expect(
			(
				await request("/contacts", a.cookie, {
					...input,
					storeId: "central",
					operationId: "other-store",
				})
			).status,
		).toBe(201);
		expect(
			(
				await request(`/contacts/${first.contact.id}/confirm`, a.cookie, {
					sessionId: a.info.sessionId,
					courierId: "rafael",
				})
			).status,
		).toBe(200);
		expect(
			(await (await request("/settings", b.cookie)).json()).settings.stores[0]
				.paused,
		).toBe(false);
		await request("/settings/availability", a.cookie, {
			sessionId: a.info.sessionId,
			storeId: "esquina",
			paused: false,
		});
		expect(
			(
				await request("/contacts", a.cookie, {
					...input,
					operationId: "resumed",
					data: { ...data, reference: "RESUMED" },
				})
			).status,
		).toBe(201);
	});
	it("valida parâmetros, mantém configurações no reload e restaura apenas a sala reiniciada", async () => {
		const { start, request } = await setup();
		const a = await start();
		const b = await start();
		expect(
			(
				await request("/settings/availability", a.cookie, {
					sessionId: a.info.sessionId,
					storeId: "esquina",
					paused: true,
					reason: " ",
				})
			).status,
		).toBe(400);
		expect(
			(
				await request("/settings/attention", a.cookie, {
					sessionId: a.info.sessionId,
					minutes: 0,
				})
			).status,
		).toBe(400);
		await request("/settings/attention", a.cookie, {
			sessionId: a.info.sessionId,
			minutes: 1,
		});
		expect(
			(await (await request("/settings", a.cookie)).json()).settings
				.attentionMinutes,
		).toBe(1);
		expect(
			(await (await request("/settings", b.cookie)).json()).settings
				.attentionMinutes,
		).toBe(15);
		const reset = (await (
			await request("/demo/reset", a.cookie, {
				sessionId: a.info.sessionId,
				mode: "empty",
			})
		).json()) as { sessionId: string };
		expect(reset.sessionId).not.toBe(a.info.sessionId);
		expect(
			(await (await request("/settings", a.cookie)).json()).settings
				.attentionMinutes,
		).toBe(15);
		expect(
			(
				await request("/settings/attention", a.cookie, {
					sessionId: a.info.sessionId,
					minutes: 99,
				})
			).status,
		).toBe(409);
	});
});
