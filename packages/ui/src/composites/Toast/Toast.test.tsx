import {
	act,
	cleanup,
	fireEvent,
	renderHook,
	screen,
	waitFor,
} from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useToast } from "./context";
import { ToastProvider } from "./ToastProvider";

afterEach(() => {
	cleanup();
	vi.useRealTimers();
});
const wrapper = ({ children }: { children: ReactNode }) => (
	<ToastProvider>{children}</ToastProvider>
);
describe("Toasts compartilhados", () => {
	it("mostra a descrição de um aviso persistente e permite expandi-la", () => {
		const hook = renderHook(useToast, { wrapper });
		act(() =>
			hook.result.current.showToast({
				type: "info",
				title: "Detalhes do aviso",
				description: "Mensagem completa para leitura.",
				persistent: true,
				expandable: true,
			}),
		);
		expect(screen.getByText("Mensagem completa para leitura.")).toBeDefined();
		const expand = screen.getByRole("button", {
			name: "Ver mais",
		});
		fireEvent.click(expand);
		expect(
			screen
				.getByRole("button", { name: "Ver menos" })
				.getAttribute("aria-expanded"),
		).toBe("true");
	});
	it("mantém somente os cinco avisos recentes e permite removê-los", async () => {
		const hook = renderHook(useToast, { wrapper });
		act(() => {
			for (let i = 0; i < 6; i++) hook.result.current.success(`Pedido ${i}`);
		});
		expect(hook.result.current.toasts.map((toast) => toast.title)).toEqual([
			"Pedido 1",
			"Pedido 2",
			"Pedido 3",
			"Pedido 4",
			"Pedido 5",
		]);
		await waitFor(() =>
			expect(document.querySelectorAll('[data-slot="toast"]')).toHaveLength(5),
		);
		fireEvent.click(
			screen.getAllByRole("button", { name: "Fechar notificação" })[0],
		);
		expect(hook.result.current.toasts).toHaveLength(4);
		act(() => hook.result.current.clearToasts());
		expect(hook.result.current.toasts).toHaveLength(0);
	});
	it("executa a ação e permite ao consumidor decidir o fechamento", () => {
		const action = vi.fn();
		const hook = renderHook(useToast, { wrapper });
		act(() =>
			hook.result.current.showToast({
				type: "success",
				title: "Retorno solicitado",
				action: { label: "Ver solicitação", onClick: action },
			}),
		);
		expect(document.activeElement).toBe(document.body);
		fireEvent.click(screen.getByRole("button", { name: "Ver solicitação" }));
		expect(action).toHaveBeenCalledOnce();
		expect(hook.result.current.toasts).toHaveLength(1);
		act(() =>
			hook.result.current.removeToast(hook.result.current.toasts[0].id),
		);
		expect(hook.result.current.toasts).toHaveLength(0);
	});
	it("expira conforme a duração configurada", async () => {
		vi.useFakeTimers();
		const hook = renderHook(useToast, { wrapper });
		act(() => hook.result.current.success("Enviado"));
		await act(() => vi.advanceTimersByTimeAsync(4999));
		expect(hook.result.current.toasts).toHaveLength(1);
		await act(() => vi.advanceTimersByTimeAsync(1));
		expect(hook.result.current.toasts).toHaveLength(0);
	});
	it("preserva o tempo restante enquanto mouse e foco estão no aviso", async () => {
		vi.useFakeTimers();
		const hook = renderHook(useToast, { wrapper });
		act(() => hook.result.current.success("Enviado"));
		const toast = document.querySelector('[data-slot="toast"]');
		if (!toast) throw new Error("Aviso ausente");
		await act(() => vi.advanceTimersByTimeAsync(2000));
		fireEvent.mouseEnter(toast);
		const close = screen.getByRole("button", { name: "Fechar notificação" });
		fireEvent.focus(close);
		fireEvent.mouseLeave(toast);
		await act(() => vi.advanceTimersByTimeAsync(6000));
		expect(hook.result.current.toasts).toHaveLength(1);
		fireEvent.blur(close, { relatedTarget: document.body });
		await act(() => vi.advanceTimersByTimeAsync(2999));
		expect(hook.result.current.toasts).toHaveLength(1);
		await act(() => vi.advanceTimersByTimeAsync(1));
		expect(hook.result.current.toasts).toHaveLength(0);
	});
	it("cancela timers ativos ao desmontar o provider", () => {
		vi.useFakeTimers();
		const clear = vi.spyOn(window, "clearTimeout");
		const hook = renderHook(useToast, { wrapper });
		act(() => hook.result.current.success("Enviado"));
		clear.mockClear();
		hook.unmount();
		expect(clear).toHaveBeenCalled();
		clear.mockRestore();
	});
});
