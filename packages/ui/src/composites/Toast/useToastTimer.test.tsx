import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useToastTimer } from "./useToastTimer";

afterEach(() => {
	cleanup();
	vi.useRealTimers();
});
describe("Relógio dos toasts", () => {
	it("pausa pelo tempo restante e retoma sem reiniciar a duração", () => {
		vi.useFakeTimers();
		const dismiss = vi.fn();
		const hook = renderHook(
			({ paused }) => useToastTimer(5000, paused, dismiss),
			{ initialProps: { paused: false } },
		);
		act(() => vi.advanceTimersByTime(2000));
		hook.rerender({ paused: true });
		act(() => vi.advanceTimersByTime(10000));
		expect(dismiss).not.toHaveBeenCalled();
		hook.rerender({ paused: false });
		act(() => vi.advanceTimersByTime(2999));
		expect(dismiss).not.toHaveBeenCalled();
		act(() => vi.advanceTimersByTime(1));
		expect(dismiss).toHaveBeenCalledOnce();
	});
	it("cancela o relógio ao desmontar e não agenda avisos persistentes", () => {
		vi.useFakeTimers();
		const dismiss = vi.fn();
		const hook = renderHook(() => useToastTimer(5000, false, dismiss));
		expect(vi.getTimerCount()).toBe(1);
		hook.unmount();
		expect(vi.getTimerCount()).toBe(0);
		renderHook(() => useToastTimer(Number.POSITIVE_INFINITY, false, dismiss));
		expect(vi.getTimerCount()).toBe(0);
		act(() => vi.advanceTimersByTime(20000));
		expect(dismiss).not.toHaveBeenCalled();
	});
});
