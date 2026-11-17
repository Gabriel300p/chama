// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useSettingsForms } from "./useSettingsForms";

const { mutate, resetMutation, showToast } = vi.hoisted(() => ({
	mutate:
		vi.fn<
			(
				minutes: number,
				callbacks: { onSuccess: (minutes: number) => void },
			) => void
		>(),
	resetMutation: vi.fn(),
	showToast: vi.fn(),
}));
vi.mock("@chama/data", () => ({
	useSetAttentionMinutes: () => ({ mutate, reset: resetMutation }),
}));
vi.mock("@chama/ui/composites", () => ({ useToast: () => ({ showToast }) }));
afterEach(() => {
	cleanup();
	vi.clearAllMocks();
});

describe("rascunho do tempo de atenção", () => {
	it("acompanha atualização externa quando limpo, inclusive reinício", () => {
		const { result, rerender } = renderHook(
			(saved) => useSettingsForms(saved),
			{ initialProps: 15 },
		);
		rerender(25);
		expect(result.current.attention.getValues().attentionMinutes).toBe(25);
		expect(result.current.dirty).toBe(false);
		rerender(15);
		expect(result.current.attention.getValues().attentionMinutes).toBe(15);
	});
	it("preserva rascunho, avisa sobre valor externo e descarta para o último salvo", () => {
		const { result, rerender } = renderHook(
			(saved) => useSettingsForms(saved),
			{ initialProps: 15 },
		);
		act(() =>
			result.current.attention.setValue("attentionMinutes", 30, {
				shouldDirty: true,
			}),
		);
		rerender(25);
		expect(result.current.attention.getValues().attentionMinutes).toBe(30);
		expect(result.current.externallyChanged).toBe(true);
		act(() => result.current.discardAttention());
		expect(result.current.attention.getValues().attentionMinutes).toBe(25);
		expect(result.current.dirty).toBe(false);
		expect(result.current.externallyChanged).toBe(false);
	});
	it("não limpa edição antes de sucesso confirmado pelo serviço", async () => {
		const { result, rerender } = renderHook(
			(saved) => useSettingsForms(saved),
			{ initialProps: 15 },
		);
		act(() =>
			result.current.attention.setValue("attentionMinutes", 30, {
				shouldDirty: true,
			}),
		);
		await act(async () => result.current.submitAttention());
		expect(mutate).toHaveBeenCalledWith(30, expect.any(Object));
		expect(result.current.dirty).toBe(true);
		act(() => {
			rerender(30);
			mutate.mock.calls[0][1].onSuccess(30);
		});
		expect(result.current.dirty).toBe(false);
		expect(showToast).toHaveBeenCalledOnce();
	});
});
