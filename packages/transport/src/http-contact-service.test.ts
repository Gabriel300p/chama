import { afterEach, describe, expect, it, vi } from "vitest";
import { HttpContactService } from "./http-contact-service";

// The fixture is constructed here rather than importing a server implementation.
const sessionId = "00000000-0000-4000-8000-000000000001";
const nextSession = "00000000-0000-4000-8000-000000000002";
class FakeSource extends EventTarget {
	static latest: FakeSource;
	onerror: (() => void) | null = null;
	closed = false;
	constructor() {
		super();
		FakeSource.latest = this;
	}
	close() {
		this.closed = true;
	}
	changed(session = sessionId, revision = 0) {
		this.dispatchEvent(
			new MessageEvent("changed", {
				data: JSON.stringify({
					sessionId: session,
					revision,
					protocolVersion: 3,
				}),
			}),
		);
	}
}
afterEach(() => vi.unstubAllGlobals());
describe("Assinatura e falhas do transporte", () => {
	it("compartilha uma conexão, sinaliza perda e recupera; fecha ao sair", () => {
		vi.stubGlobal("EventSource", FakeSource);
		const service = new HttpContactService();
		const events: unknown[] = [];
		const stop = service.subscribe((event) => events.push(event));
		const source = FakeSource.latest;
		const second = service.subscribe(() => {});
		expect(FakeSource.latest).toBe(source);
		source.changed();
		source.onerror?.();
		source.changed();
		expect(events).toContainEqual({
			type: "connection",
			status: "reconnecting",
		});
		expect(events.at(-1)).toEqual({ type: "connection", status: "connected" });
		stop();
		expect(source.closed).toBe(false);
		second();
		expect(source.closed).toBe(true);
	});
	it("não repete uma mutação sem confirmação e permite recuperar o mesmo identificador", async () => {
		const calls: RequestInit[] = [];
		vi.stubGlobal(
			"fetch",
			vi.fn(async (_url: string, init: RequestInit) => {
				calls.push(init);
				if (init.method === "GET")
					return Response.json({
						sessionId,
						revision: 0,
						protocolVersion: 3,
						contacts: [],
					});
				throw new TypeError("offline");
			}),
		);
		const service = new HttpContactService();
		await service.list();
		const data = {
			reference: "1",
			phone: "11900000001",
			contactName: "Ana",
			message: "Combinar acesso",
		};
		await expect(service.create("esquina", data, "same")).rejects.toMatchObject(
			{ code: "unavailable" },
		);
		expect(calls.filter((call) => call.method === "POST")).toHaveLength(1);
		await expect(service.create("esquina", data, "same")).rejects.toMatchObject(
			{ code: "unavailable" },
		);
		expect(JSON.parse(String(calls[2].body)).operationId).toBe("same");
	});
	it("descarta uma leitura antiga que chega depois de um evento de reinício", async () => {
		vi.stubGlobal("EventSource", FakeSource);
		let resolve: (response: Response) => void = () => {};
		vi.stubGlobal(
			"fetch",
			vi.fn(
				() =>
					new Promise<Response>((done) => {
						resolve = done;
					}),
			),
		);
		const service = new HttpContactService();
		const stop = service.subscribe(() => {});
		FakeSource.latest.changed();
		const reading = service.list();
		FakeSource.latest.changed(nextSession);
		resolve(
			Response.json({
				sessionId,
				revision: 0,
				protocolVersion: 3,
				contacts: [],
			}),
		);
		await expect(reading).rejects.toMatchObject({ code: "session_changed" });
		stop();
	});
});

it("detecta expiração por HTTP após perder o evento SSE e aguarda retomada explícita", async () => {
	vi.stubGlobal("EventSource", FakeSource);
	let expired = false;
	let starts = 0;
	vi.stubGlobal(
		"fetch",
		vi.fn(async (url: string) => {
			if (url.endsWith("/demo/session")) {
				starts += 1;
				return Response.json({ sessionId, revision: 0, protocolVersion: 3 });
			}
			return expired
				? Response.json(
						{ code: "session_expired", message: "Demonstração expirada" },
						{ status: 410 },
					)
				: Response.json({
						sessionId,
						revision: 0,
						protocolVersion: 3,
						contacts: [],
					});
		}),
	);
	const service = new HttpContactService("/api", true);
	const events: unknown[] = [];
	const stop = service.subscribe((event) => {
		events.push(event);
		if (event.type === "changed") void service.list().catch(() => {});
	});
	await service.list();
	expired = true;
	FakeSource.latest.onerror?.();
	await vi.waitFor(() =>
		expect(events).toContainEqual({ type: "connection", status: "expired" }),
	);
	expect(FakeSource.latest.closed).toBe(true);
	await expect(service.list()).rejects.toMatchObject({
		code: "session_expired",
	});
	expect(starts).toBe(1);
	stop();
});

const settings = { attentionMinutes: 15, stores: [] };
const flush = () => new Promise((resolve) => setTimeout(resolve, 0));
it("não invalida o primeiro snapshot quando o SSE anuncia a mesma revisão", async () => {
	vi.stubGlobal("EventSource", FakeSource);
	let contactsDone: (response: Response) => void = () => {};
	let settingsDone: (response: Response) => void = () => {};
	vi.stubGlobal(
		"fetch",
		vi.fn(
			(url: string) =>
				new Promise<Response>((resolve) => {
					if (url.endsWith("/contacts")) contactsDone = resolve;
					else settingsDone = resolve;
				}),
		),
	);
	const service = new HttpContactService();
	const events: unknown[] = [];
	const stop = service.subscribe((event) => events.push(event));
	const contactsRead = service.list(),
		settingsRead = service.read();
	FakeSource.latest.changed();
	contactsDone(
		Response.json({ sessionId, revision: 0, protocolVersion: 3, contacts: [] }),
	);
	settingsDone(
		Response.json({ sessionId, revision: 0, protocolVersion: 3, settings }),
	);
	await Promise.all([contactsRead, settingsRead]);
	await flush();
	expect(
		events.filter((event) => (event as { type: string }).type === "changed"),
	).toEqual([]);
	FakeSource.latest.changed();
	await flush();
	expect(
		events.filter((event) => (event as { type: string }).type === "changed"),
	).toEqual([]);
	stop();
});
it.each([
	"contacts",
	"settings",
] as const)("não deixa uma leitura de %s esconder a revisão atrasada do outro recurso", async (resource) => {
	vi.stubGlobal("EventSource", FakeSource);
	vi.stubGlobal(
		"fetch",
		vi.fn(async (url: string) =>
			Response.json({
				sessionId,
				revision: url.endsWith(`/${resource}`) ? 2 : 1,
				protocolVersion: 3,
				contacts: [],
				settings,
			}),
		),
	);
	const service = new HttpContactService();
	const events: unknown[] = [];
	const stop = service.subscribe((event) => events.push(event));
	await Promise.all([service.list(), service.read()]);
	FakeSource.latest.changed(sessionId, 2);
	await flush();
	expect(events).toContainEqual({
		type: "changed",
		resources: [resource === "contacts" ? "settings" : "contacts"],
	});
	stop();
});
it("reconcilia um aviso que chegou durante uma leitura de revisão anterior", async () => {
	vi.stubGlobal("EventSource", FakeSource);
	let done: (response: Response) => void = () => {};
	vi.stubGlobal(
		"fetch",
		vi.fn((url: string) =>
			url.endsWith("/contacts")
				? new Promise<Response>((resolve) => {
						done = resolve;
					})
				: Promise.resolve(
						Response.json({
							sessionId,
							revision: 2,
							protocolVersion: 3,
							settings,
						}),
					),
		),
	);
	const service = new HttpContactService();
	const events: unknown[] = [];
	const stop = service.subscribe((event) => events.push(event));
	await service.read();
	const reading = service.list();
	FakeSource.latest.changed(sessionId, 2);
	done(
		Response.json({ sessionId, revision: 1, protocolVersion: 3, contacts: [] }),
	);
	await reading;
	await flush();
	expect(events).toContainEqual({ type: "changed", resources: ["contacts"] });
	stop();
});
it("cancela o fetch de consulta sem simular perda de conexão", async () => {
	vi.stubGlobal("EventSource", FakeSource);
	let received: AbortSignal | undefined;
	vi.stubGlobal(
		"fetch",
		vi.fn(
			(_url: string, init: RequestInit) =>
				new Promise<Response>((_resolve, reject) => {
					received = init.signal ?? undefined;
					received?.addEventListener("abort", () => reject(received?.reason), {
						once: true,
					});
				}),
		),
	);
	const service = new HttpContactService();
	const events: unknown[] = [];
	const stop = service.subscribe((event) => events.push(event));
	const controller = new AbortController();
	const read = service.list(controller.signal);
	controller.abort();
	await expect(read).rejects.toMatchObject({ name: "AbortError" });
	expect(received?.aborted).toBe(true);
	expect(events).not.toContainEqual({
		type: "connection",
		status: "reconnecting",
	});
	stop();
});

it("reconcilia consultas concorrentes quando a resposta mais antiga chega por último", async () => {
	vi.stubGlobal("EventSource", FakeSource);
	let firstDone: (response: Response) => void = () => {};
	let contactsCalls = 0;
	vi.stubGlobal(
		"fetch",
		vi.fn((url: string) => {
			if (!url.endsWith("/contacts"))
				return Promise.resolve(
					Response.json({
						sessionId,
						revision: 2,
						protocolVersion: 3,
						settings,
					}),
				);
			contactsCalls += 1;
			return contactsCalls === 1
				? new Promise<Response>((resolve) => {
						firstDone = resolve;
					})
				: Promise.resolve(
						Response.json({
							sessionId,
							revision: 2,
							protocolVersion: 3,
							contacts: [],
						}),
					);
		}),
	);
	const service = new HttpContactService();
	const events: unknown[] = [];
	const stop = service.subscribe((event) => events.push(event));
	await service.read();
	const older = service.list(),
		newer = service.list();
	FakeSource.latest.changed(sessionId, 2);
	await newer;
	firstDone(
		Response.json({ sessionId, revision: 1, protocolVersion: 3, contacts: [] }),
	);
	await older;
	await flush();
	expect(events).toContainEqual({ type: "changed", resources: ["contacts"] });
	stop();
});
