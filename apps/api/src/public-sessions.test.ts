import type { AddressInfo } from "node:net";
import { afterEach, describe, expect, it } from "vitest";
import { createContactServer } from "./server";

const apps: ReturnType<typeof createContactServer>[] = [];
afterEach(async () => {
	await Promise.all(apps.splice(0).map((app) => app.close()));
});
async function setup(options: Parameters<typeof createContactServer>[0] = {}) {
	const app = createContactServer({ publicMode: true, ...options });
	apps.push(app);
	await new Promise<void>((resolve) =>
		app.server.listen(0, "127.0.0.1", resolve),
	);
	const base = `http://127.0.0.1:${(app.server.address() as AddressInfo).port}/api`;
	const request = (path: string, input?: unknown, cookie?: string) =>
		apiFetch(base + path, {
			method: input === undefined ? "GET" : "POST",
			headers: {
				...(cookie ? { Cookie: cookie } : {}),
				...(input === undefined
					? {}
					: { "Content-Type": "application/json", "X-Chama-Protocol": "2" }),
			},
			body: input === undefined ? undefined : JSON.stringify(input),
		});
	const snapshot = async () =>
		(await (await request("/contacts")).json()) as {
			sessionId: string;
			revision: number;
			contacts: { id: string; reference: string; status: string }[];
		};
	const empty = async () => {
		const current = await snapshot();
		return (await (
			await request("/demo/reset", {
				sessionId: current.sessionId,
				mode: "empty",
			})
		).json()) as Awaited<ReturnType<typeof snapshot>>;
	};
	return { app, base, request, snapshot, empty };
}
const data = {
	reference: "PUBLIC",
	phone: "11900000001",
	contactName: "QA",
	message: "Combinar o acesso",
};
describe("Operação pública compartilhada entre dispositivos", () => {
	it("dispensa cookie e bootstrap; clientes novos e cookies antigos enxergam o mesmo registro", async () => {
		const { request, snapshot, empty } = await setup();
		const first = await empty();
		for (const cookie of [
			undefined,
			"chama-demo=old-device-a",
			"chama-demo=old-device-b",
		]) {
			const boot = await request("/demo/session", {}, cookie);
			expect(boot.headers.get("set-cookie")).toBeNull();
			expect(await boot.json()).toEqual({
				sessionId: first.sessionId,
				revision: 0,
				protocolVersion: 2,
			});
		}
		const created = await request(
			"/contacts",
			{
				sessionId: first.sessionId,
				storeId: "esquina",
				data,
				operationId: "one",
			},
			"chama-demo=old-device-a",
		);
		expect(created.status).toBe(201);
		const fromPhone = await (
			await request("/contacts", undefined, "chama-demo=old-device-b")
		).json();
		expect(fromPhone).toEqual(await snapshot());
		expect(fromPhone.contacts).toHaveLength(1);
		expect(
			(
				await request(`/contacts/${fromPhone.contacts[0].id}/returns`, {
					sessionId: first.sessionId,
					courierId: "rafael",
					expectedVersion: 0,
					operationId: "public-return",
					outcome: "contact_made",
					comment: "",
				})
			).status,
		).toBe(200);
		expect((await snapshot()).contacts[0].status).toBe("attended");
	});
	it("limita os contatos globais e mantém a idempotência no limite", async () => {
		const { request, empty } = await setup({ maxContacts: 1 });
		const current = await empty();
		const input = {
			sessionId: current.sessionId,
			storeId: "esquina",
			data,
			operationId: "one",
		};
		expect((await request("/contacts", input)).status).toBe(201);
		expect(
			(await request("/contacts", input, "chama-demo=another-device")).status,
		).toBe(201);
		expect(
			(
				await request("/contacts", {
					...input,
					data: { ...data, reference: "second" },
					operationId: "two",
				})
			).status,
		).toBe(429);
	});
	it("publica o mesmo SSE para clientes independentes e rejeita escritas anteriores ao reinício manual", async () => {
		const { request, base, empty, snapshot } = await setup();
		const initial = await empty();
		const controllers = [new AbortController(), new AbortController()];
		try {
			const readers = await Promise.all(
				controllers.map(async (controller, i) => {
					const response = await apiFetch(`${base}/events`, {
						headers: { Cookie: `chama-demo=device-${i}` },
						signal: controller.signal,
					});
					const reader = response.body?.getReader();
					if (!reader) throw new Error("Sem stream");
					expect(
						new TextDecoder().decode((await reader.read()).value),
					).toContain(initial.sessionId);
					return reader;
				}),
			);
			await request("/contacts", {
				sessionId: initial.sessionId,
				storeId: "esquina",
				data,
				operationId: "one",
			});
			for (const reader of readers)
				expect(new TextDecoder().decode((await reader.read()).value)).toContain(
					'"revision":1',
				);
			await request("/demo/reset", {
				sessionId: initial.sessionId,
				mode: "examples",
			});
			const next = await snapshot();
			expect(next.sessionId).not.toBe(initial.sessionId);
			for (const reader of readers)
				expect(new TextDecoder().decode((await reader.read()).value)).toContain(
					next.sessionId,
				);
			expect(
				(
					await request("/contacts", {
						sessionId: initial.sessionId,
						storeId: "esquina",
						data,
						operationId: "old",
					})
				).status,
			).toBe(409);
		} finally {
			for (const controller of controllers) controller.abort();
		}
	});
	it("compartilha pausa e atenção, preserva contatos e reinicia configurações para todos", async () => {
		const { request, empty, snapshot } = await setup();
		const current = await empty();
		const input = {
			sessionId: current.sessionId,
			storeId: "esquina",
			data,
			operationId: "accepted",
		};
		await request("/contacts", input);
		expect(
			(
				await request("/settings/availability", {
					sessionId: current.sessionId,
					storeId: "esquina",
					paused: true,
					reason: " ",
				})
			).status,
		).toBe(400);
		await request("/settings/availability", {
			sessionId: current.sessionId,
			storeId: "esquina",
			paused: true,
			reason: "Intervalo",
		});
		expect(
			(
				await request(
					"/contacts",
					{
						...input,
						data: { ...data, reference: "blocked" },
						operationId: "blocked",
					},
					"chama-demo=phone",
				)
			).status,
		).toBe(400);
		expect((await request("/contacts", input)).status).toBe(201);
		expect(
			(
				await request("/contacts", {
					...input,
					storeId: "central",
					operationId: "another-store",
				})
			).status,
		).toBe(201);
		await request("/settings/attention", {
			sessionId: current.sessionId,
			minutes: 1,
		});
		expect(
			(
				await (
					await request("/settings", undefined, "chama-demo=other-admin")
				).json()
			).settings,
		).toMatchObject({
			attentionMinutes: 1,
			stores: expect.arrayContaining([
				{ storeId: "esquina", paused: true, reason: "Intervalo" },
			]),
		});
		await request("/settings/availability", {
			sessionId: current.sessionId,
			storeId: "esquina",
			paused: false,
		});
		expect(
			(
				await request("/contacts", {
					...input,
					data: { ...data, reference: "resumed" },
					operationId: "resumed",
				})
			).status,
		).toBe(201);
		await request("/demo/reset", {
			sessionId: current.sessionId,
			mode: "empty",
		});
		expect((await snapshot()).contacts).toEqual([]);
		expect((await (await request("/settings")).json()).settings).toMatchObject({
			attentionMinutes: 15,
			stores: expect.arrayContaining([
				{ storeId: "esquina", paused: false, reason: null },
			]),
		});
		expect(
			(
				await request("/settings/attention", {
					sessionId: current.sessionId,
					minutes: 99,
				})
			).status,
		).toBe(409);
	});
});

function apiFetch(input: string | URL | Request, init?: RequestInit) {
	return fetch(input, {
		...init,
		headers: { "X-Chama-Protocol": "2", ...init?.headers },
	});
}
