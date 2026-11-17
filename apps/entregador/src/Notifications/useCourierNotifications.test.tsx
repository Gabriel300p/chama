// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { StrictMode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { contact } from "./testContacts";
import { useCourierNotifications } from "./useCourierNotifications";

beforeEach(() => {
	vi.useFakeTimers();
	vi.setSystemTime(new Date("2026-11-16T13:00:00Z"));
	Object.defineProperty(document, "visibilityState", {
		configurable: true,
		value: "visible",
	});
});
afterEach(() => {
	cleanup();
	vi.useRealTimers();
});

describe("apresentação de notificações", () => {
	it("mantém 2s inteiros, agrega sem reiniciar leitura e limpa timers em Strict Mode", () => {
		const a = contact("A"),
			b = contact("B"),
			c = contact("C");
		const { result, rerender, unmount } = renderHook(
			({ rows }) => useCourierNotifications(rows, 15, 0),
			{ initialProps: { rows: [a] }, wrapper: StrictMode },
		);
		expect(result.current.unread).toHaveLength(1);
		expect(vi.getTimerCount()).toBe(0);
		rerender({ rows: [a, b] });
		act(() => vi.advanceTimersByTime(249));
		expect(result.current.current).toBeNull();
		act(() => vi.advanceTimersByTime(1));
		const id = result.current.current?.id ?? 0;
		act(() => result.current.entered(id));
		act(() => vi.advanceTimersByTime(1999));
		expect(result.current.phase).toBe("visible");
		rerender({ rows: [a, b, c] });
		act(() => vi.advanceTimersByTime(1));
		expect(result.current.phase).toBe("leaving");
		act(() => result.current.exited(id));
		expect(result.current.pulseId).toBe(0);
		act(() => vi.advanceTimersByTime(250));
		const next = result.current.current?.id ?? 0;
		act(() => result.current.entered(next));
		act(() => vi.advanceTimersByTime(2000));
		act(() => result.current.exited(next));
		expect(result.current.phase).toBe("pulsing");
		act(() => vi.advanceTimersByTime(900));
		expect(result.current.phase).toBe("idle");
		expect(result.current.announcement).toBe("");
		unmount();
		expect(vi.getTimerCount()).toBe(0);
	});
	it("suspende na aba oculta, agrega sinais e retoma sem duplicar", () => {
		const a = contact("A"),
			b = contact("B"),
			c = contact("C");
		const { result, rerender } = renderHook(
			({ rows }) => useCourierNotifications(rows, 15, 0),
			{ initialProps: { rows: [a] }, wrapper: StrictMode },
		);
		rerender({ rows: [a, b] });
		act(() => vi.advanceTimersByTime(250));
		act(() => {
			Object.defineProperty(document, "visibilityState", {
				configurable: true,
				value: "hidden",
			});
			document.dispatchEvent(new Event("visibilitychange"));
		});
		rerender({ rows: [a, b, c] });
		act(() => vi.advanceTimersByTime(10000));
		expect(result.current.current).toBeNull();
		expect(result.current.pulseId).toBe(0);
		expect(result.current.announcement).toBe("");
		act(() => {
			Object.defineProperty(document, "visibilityState", {
				configurable: true,
				value: "visible",
			});
			document.dispatchEvent(new Event("visibilitychange"));
		});
		act(() => vi.advanceTimersByTime(250));
		expect(result.current.current?.detail).toBe("2 novos contatos");
		expect(result.current.unread).toHaveLength(3);
	});
});
