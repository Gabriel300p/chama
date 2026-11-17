import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { expect, it, vi } from "vitest";

const code = readFileSync("apps/entregador/public/sw.js", "utf8");
function worker() {
	const listeners = new Map<string, (event: unknown) => void>();
	const showNotification = vi.fn().mockResolvedValue(undefined);
	const navigate = vi.fn().mockResolvedValue(undefined);
	const focus = vi.fn().mockResolvedValue(undefined);
	const openWindow = vi.fn().mockResolvedValue(undefined);
	const self = {
		registration: {
			scope: "https://test.example/entregador/",
			showNotification,
		},
		addEventListener: (name: string, callback: (event: unknown) => void) =>
			listeners.set(name, callback),
		clients: {
			matchAll: async () => [
				{ url: "https://test.example/entregador/", navigate, focus },
			],
			openWindow,
		},
	};
	runInNewContext(code, { self, URL, Date });
	return { self, listeners, showNotification, navigate, focus, openWindow };
}
it("shows a visible notification, uses only app-scoped icons and keeps expired content generic", async () => {
	const { listeners, showNotification } = worker();
	let completion: Promise<void> | undefined;
	const push = (data: unknown) =>
		listeners.get("push")?.({
			data: { json: () => data },
			waitUntil: (promise: Promise<void>) => {
				completion = promise;
			},
		});
	push({
		title: "Z Deli solicita retorno",
		body: "Pedido 2088",
		expiresAt: Date.now() + 60000,
		contactId: "CH-1",
		tag: "test",
	});
	await completion;
	expect(showNotification).toHaveBeenCalledWith(
		"Z Deli solicita retorno",
		expect.objectContaining({
			body: "Pedido 2088",
			icon: "https://test.example/entregador/icons/chama-192.png",
		}),
	);
	push({ title: "Antigo", body: "Mensagem antiga", expiresAt: 0 });
	await completion;
	expect(showNotification.mock.calls[1][0]).toBe("Há uma atualização no Chama");
	expect(showNotification.mock.calls[1][1].body).not.toContain(
		"Mensagem antiga",
	);
});
it("opens the selected contact in the existing app without confirming and ignores supplied external URLs", async () => {
	const { listeners, navigate, focus, openWindow } = worker();
	let completion: Promise<void> | undefined;
	const close = vi.fn();
	listeners.get("notificationclick")?.({
		notification: {
			close,
			data: {
				contactId: "CH-1",
				participant: "esquina",
				sessionId: "operation-1",
				url: "https://evil.example/",
			},
		},
		waitUntil: (promise: Promise<void>) => {
			completion = promise;
		},
	});
	await completion;
	expect(navigate).toHaveBeenCalledWith(
		"https://test.example/entregador/?contact=CH-1&operation=operation-1&participant=esquina",
	);
	expect(focus).toHaveBeenCalledOnce();
	expect(close).toHaveBeenCalledOnce();
	expect(openWindow).not.toHaveBeenCalled();
});
it("opens a new app window when no matching app is open", async () => {
	const { self, listeners, openWindow } = worker();
	self.clients.matchAll = async () => [];
	let completion: Promise<void> | undefined;
	listeners.get("notificationclick")?.({
		notification: { close() {}, data: {} },
		waitUntil: (promise: Promise<void>) => {
			completion = promise;
		},
	});
	await completion;
	expect(openWindow).toHaveBeenCalledWith("https://test.example/entregador/");
});
