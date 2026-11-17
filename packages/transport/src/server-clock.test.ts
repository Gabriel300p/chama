import { afterEach, expect, it, vi } from "vitest";
import { HttpContactService } from "./http-contact-service";

const sessionId = "00000000-0000-4000-8000-000000000001";
const serverTime = Date.parse("2026-11-17T13:13:40Z");

afterEach(() => {
	vi.unstubAllGlobals();
	vi.restoreAllMocks();
	vi.useRealTimers();
});

it.each([
	-120000, 86400000,
])("sincroniza HTTP Date com relógio local deslocado em %dms e avança por tempo monotônico", async (offset) => {
	vi.useFakeTimers({ toFake: ["Date"] });
	vi.setSystemTime(serverTime + offset);
	const monotonic = vi.spyOn(performance, "now").mockReturnValue(500);
	vi.stubGlobal(
		"fetch",
		vi.fn(async () =>
			Response.json(
				{ sessionId, revision: 1, protocolVersion: 2, contacts: [] },
				{ headers: { Date: new Date(serverTime).toUTCString() } },
			),
		),
	);
	const service = new HttpContactService();
	await service.list();
	expect(service.now()).toBe(serverTime + 1000);
	vi.setSystemTime(serverTime + 2 * 86400000);
	monotonic.mockReturnValue(750);
	expect(service.now()).toBe(serverTime + 1250);
});

it("preserva o relógio sincronizado diante de uma resposta mais antiga ou sem Date", async () => {
	const monotonic = vi.spyOn(performance, "now").mockReturnValue(0);
	let date: string | undefined = new Date(serverTime).toUTCString();
	vi.stubGlobal(
		"fetch",
		vi.fn(async () =>
			Response.json(
				{ sessionId, revision: 1, protocolVersion: 2, contacts: [] },
				{ headers: date ? { Date: date } : {} },
			),
		),
	);
	const service = new HttpContactService();
	await service.list();
	monotonic.mockReturnValue(5000);
	date = new Date(serverTime - 60000).toUTCString();
	await service.list();
	expect(service.now()).toBe(serverTime + 6000);
	monotonic.mockReturnValue(6000);
	date = undefined;
	await service.list();
	expect(service.now()).toBe(serverTime + 7000);
});
