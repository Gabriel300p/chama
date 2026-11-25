// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { type RecoveryInput, recoveryPhase, useRecovery } from "./useRecovery";

const ready: RecoveryInput = {
	hasData: true,
	isError: false,
	pending: false,
	fetching: false,
	paused: false,
	connection: "connected",
};
afterEach(() => {
	cleanup();
	vi.useRealTimers();
});
it("waits five seconds, preserves data and removes the notice immediately after recovery", () => {
	vi.useFakeTimers();
	const { result, rerender, unmount } = renderHook(
		(input) => useRecovery(input),
		{ initialProps: ready },
	);
	rerender({ ...ready, connection: "reconnecting" });
	act(() => vi.advanceTimersByTime(4999));
	expect(result.current).toBe("ready");
	act(() => vi.advanceTimersByTime(1));
	expect(result.current).toBe("reconnecting");
	rerender(ready);
	expect(result.current).toBe("ready");
	rerender({ ...ready, connection: "reconnecting" });
	act(() => vi.advanceTimersByTime(4999));
	expect(result.current).toBe("ready");
	unmount();
	expect(vi.getTimerCount()).toBe(0);
});
it("distinguishes a slow read, offline pause, exhausted error and expired operation", () => {
	const input = { ...ready, hasData: false, pending: true, fetching: true };
	expect(recoveryPhase(input, false)).toBe("loading");
	expect(recoveryPhase(input, true)).toBe("slow");
	expect(
		recoveryPhase(
			{ ...input, isError: true, fetching: false, paused: true },
			true,
		),
	).toBe("slow");
	expect(
		recoveryPhase({ ...input, isError: true, fetching: false }, true),
	).toBe("unavailable");
	expect(recoveryPhase({ ...ready, connection: "expired" }, false)).toBe(
		"expired",
	);
});
it("a short interruption never becomes an error view", () => {
	vi.useFakeTimers();
	const { result, rerender } = renderHook((input) => useRecovery(input), {
		initialProps: ready,
	});
	rerender({ ...ready, isError: true });
	act(() => vi.advanceTimersByTime(3000));
	rerender(ready);
	act(() => vi.advanceTimersByTime(5000));
	expect(result.current).toBe("ready");
});

it("keeps cached content ready during quick revalidation and warns after five seconds", () => {
	vi.useFakeTimers();
	const { result, rerender } = renderHook(
		(input: RecoveryInput) => useRecovery(input),
		{
			initialProps: ready,
		},
	);
	rerender({ ...ready, fetching: true, refreshing: true });
	act(() => vi.advanceTimersByTime(4999));
	expect(result.current).toBe("ready");
	act(() => vi.advanceTimersByTime(1));
	expect(result.current).toBe("reconnecting");
	rerender(ready);
	expect(result.current).toBe("ready");
});
