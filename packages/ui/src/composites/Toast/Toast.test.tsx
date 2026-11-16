import {
	act,
	cleanup,
	fireEvent,
	renderHook,
	screen,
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
	it("mantém somente os cinco avisos recentes e permite removê-los", () => {
		const hook = renderHook(useToast, { wrapper });
		act(() => {
			for (let i = 0; i < 6; i++) hook.result.current.success(`Pedido ${i}`);
		});
		expect(screen.queryByText("Pedido 0", { exact: true })).toBeNull();
		expect(document.querySelectorAll('[data-slot="toast"]')).toHaveLength(5);
		fireEvent.click(
			screen.getAllByRole("button", { name: "Fechar notificação" })[0],
		);
		expect(document.querySelectorAll('[data-slot="toast"]')).toHaveLength(4);
		act(() => hook.result.current.clearToasts());
		expect(document.querySelectorAll('[data-slot="toast"]')).toHaveLength(0);
	});
	it("executa a ação uma vez, fecha o aviso e não move foco ao surgir", () => {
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
		expect(document.querySelectorAll('[data-slot="toast"]')).toHaveLength(0);
	});
	it("expira conforme a duração configurada", async () => {
		vi.useFakeTimers();
		const hook = renderHook(useToast, { wrapper });
		act(() => hook.result.current.success("Enviado"));
		await act(() => vi.advanceTimersByTimeAsync(4999));
		expect(document.querySelectorAll('[data-slot="toast"]')).toHaveLength(1);
		await act(() => vi.advanceTimersByTimeAsync(1));
		expect(document.querySelectorAll('[data-slot="toast"]')).toHaveLength(0);
	});
});
