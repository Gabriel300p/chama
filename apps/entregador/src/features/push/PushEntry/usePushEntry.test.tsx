// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const fixture = vi.hoisted(() => ({
	data: undefined as
		| undefined
		| { valid: boolean; contactId?: string; reason?: string },
	isError: false,
	isPending: false,
	refetch: vi.fn(),
}));
vi.mock("@chama/data", () => ({ usePushTarget: vi.fn(() => fixture) }));
vi.mock("@chama/transport", () => ({ HttpPushService: class {} }));

import { usePushTarget } from "@chama/data";
import { usePushEntry } from "./usePushEntry";

afterEach(() => {
	cleanup();
	fixture.data = undefined;
	fixture.isError = false;
	history.replaceState(null, "", "/");
	vi.clearAllMocks();
});
describe("entrada por push", () => {
	it("consome link inválido, mantém parâmetros e permite fechar sem reaparecer", () => {
		history.replaceState(
			{ navigation: "preserved" },
			"",
			"/?participant=central&contact=old&operation=old&other=ok",
		);
		fixture.data = { valid: false, reason: "expired" };
		const { result, rerender } = renderHook(() => usePushEntry(true));
		expect(result.current.notice).toContain("já terminou");
		expect(location.search).toBe("?participant=central&other=ok");
		expect(history.state).toEqual({ navigation: "preserved" });
		expect(usePushTarget).toHaveBeenLastCalledWith(
			expect.anything(),
			null,
			null,
		);
		act(() => result.current.dismiss());
		fixture.data = { valid: false, reason: "expired" };
		rerender();
		expect(result.current.notice).toBeNull();
	});
	it("mantém o destino válido após consumir a URL e não vira faixa de operação antiga", () => {
		history.replaceState(null, "", "/?contact=A&operation=current");
		fixture.data = { valid: true, contactId: "A" };
		const { result, rerender } = renderHook(() => usePushEntry(true));
		expect(result.current.initialContactId).toBe("A");
		expect(location.search).toBe("");
		fixture.data = { valid: false, reason: "expired" };
		rerender();
		expect(result.current.notice).toBeNull();
	});
	it("preserva link quando há erro de rede para permitir tentativa explícita", () => {
		history.replaceState(null, "", "/?contact=A&operation=current");
		fixture.isError = true;
		const { result } = renderHook(() => usePushEntry(true));
		expect(result.current.error).toBe(true);
		expect(location.search).toContain("contact=A");
		act(() => result.current.retry());
		expect(fixture.refetch).toHaveBeenCalledTimes(1);
	});
});
