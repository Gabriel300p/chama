// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { StrictMode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useResumeRefresh } from "./useResumeRefresh";

function visibility(value: "hidden" | "visible") {
	Object.defineProperty(document, "visibilityState", {
		configurable: true,
		value,
	});
	document.dispatchEvent(new Event("visibilitychange"));
}
afterEach(() => {
	cleanup();
	visibility("visible");
});
describe("retomada por ciclo de vida", () => {
	it("revalida até uma saída imediata e exige contatos e configurações novos", () => {
		const refresh = vi.fn();
		const initialProps = {
			contactsAt: 1,
			settingsAt: 1,
			success: true,
			fetching: false,
			refresh,
		};
		const { result, rerender, unmount } = renderHook(useResumeRefresh, {
			initialProps,
			wrapper: StrictMode,
		});
		expect(result.current.resuming).toBe(false);
		expect(result.current.refreshing).toBe(false);
		act(() => visibility("hidden"));
		expect(result.current.resuming).toBe(true);
		expect(result.current.refreshing).toBe(false);
		act(() => visibility("visible"));
		expect(result.current.refreshing).toBe(true);
		expect(refresh).toHaveBeenCalledTimes(1);
		rerender({ ...initialProps, contactsAt: 2 });
		expect(result.current.resuming).toBe(true);
		rerender({ ...initialProps, contactsAt: 2, settingsAt: 2, success: false });
		expect(result.current.resuming).toBe(true);
		rerender({ ...initialProps, contactsAt: 2, settingsAt: 2 });
		expect(result.current.resuming).toBe(false);
		act(() => visibility("visible"));
		expect(refresh).toHaveBeenCalledTimes(1);
		unmount();
		act(() => {
			visibility("hidden");
			visibility("visible");
		});
		expect(refresh).toHaveBeenCalledTimes(1);
	});
	it("restauração do bfcache também exige nova leitura e erro mantém a proteção", () => {
		const refresh = vi.fn();
		const props = {
			contactsAt: 1,
			settingsAt: 1,
			success: true,
			fetching: false,
			refresh,
		};
		const { result, rerender } = renderHook(useResumeRefresh, {
			initialProps: props,
		});
		act(() =>
			window.dispatchEvent(
				new PageTransitionEvent("pageshow", { persisted: true }),
			),
		);
		expect(refresh).toHaveBeenCalledTimes(1);
		rerender({ ...props, success: false });
		expect(result.current.resuming).toBe(true);
		rerender({ ...props, contactsAt: 3, settingsAt: 3 });
		expect(result.current.resuming).toBe(false);
	});
});
