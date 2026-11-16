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
	changed(session = sessionId) {
		this.dispatchEvent(
			new MessageEvent("changed", {
				data: JSON.stringify({ sessionId: session, revision: 0 }),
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
