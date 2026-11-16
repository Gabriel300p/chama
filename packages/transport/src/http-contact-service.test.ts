import { afterEach, describe, expect, it, vi } from "vitest";
import { HttpContactService } from "./http-contact-service";

// The fixture is constructed here rather than importing a server implementation.
const sessionId = "00000000-0000-4000-8000-000000000001";
const nextSession = "00000000-0000-4000-8000-000000000002";
class FakeSource extends EventTarget {
	static latest: FakeSource;
	onerror: (() => void) | null = null;
	closed = false;
	readyState = 1;
	constructor() {
		super();
		FakeSource.latest = this;
	}
	close() {
		this.closed = true;
	}
	changed(session = sessionId) {
		this.dispatchEvent(
			new MessageEvent("changed", {
				data: JSON.stringify({ sessionId: session, revision: 0 }),
			}),
		);
	}
}
afterEach(() => vi.unstubAllGlobals());
it("reabre SSE encerrado com espera progressiva sem depender de evento online", () => {
	vi.useFakeTimers();
	vi.stubGlobal("EventSource", FakeSource);
	const service = new HttpContactService();
	const stop = service.subscribe(() => {});
	try {
		const old = FakeSource.latest;
		old.readyState = 2;
		old.onerror?.();
		expect(old.closed).toBe(true);
		vi.advanceTimersByTime(999);
		expect(FakeSource.latest).toBe(old);
		vi.advanceTimersByTime(1);
		expect(FakeSource.latest).not.toBe(old);
		const current = FakeSource.latest;
		current.readyState = 2;
		current.onerror?.();
		stop();
		vi.advanceTimersByTime(15000);
		expect(FakeSource.latest).toBe(current);
	} finally {
		stop();
		vi.useRealTimers();
	}
});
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
					return Response.json({ sessionId, revision: 0, contacts: [] });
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
		resolve(Response.json({ sessionId, revision: 0, contacts: [] }));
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
				return Response.json({ sessionId, revision: 0 });
			}
			return expired
				? Response.json(
						{ code: "session_expired", message: "Demonstração expirada" },
						{ status: 410 },
					)
				: Response.json({ sessionId, revision: 0, contacts: [] });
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

it("retoma conexão encerrada ao voltar ao primeiro plano e remove listeners ao sair", () => {
	const win = new EventTarget();
	const doc = Object.assign(new EventTarget(), { visibilityState: "visible" });
	vi.stubGlobal("window", win);
	vi.stubGlobal("document", doc);
	vi.stubGlobal("EventSource", FakeSource);
	const service = new HttpContactService();
	const events: unknown[] = [];
	const stop = service.subscribe((event) => events.push(event));
	const old = FakeSource.latest;
	old.readyState = 2;
	doc.dispatchEvent(new Event("visibilitychange"));
	expect(old.closed).toBe(true);
	expect(FakeSource.latest).not.toBe(old);
	expect(events).toContainEqual({ type: "changed" });
	const connected = FakeSource.latest;
	doc.dispatchEvent(new Event("visibilitychange"));
	expect(FakeSource.latest).toBe(connected);
	stop();
	const count = events.length;
	doc.dispatchEvent(new Event("visibilitychange"));
	win.dispatchEvent(new Event("online"));
	expect(events).toHaveLength(count);
});
