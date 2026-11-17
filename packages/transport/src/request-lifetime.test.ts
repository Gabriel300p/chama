import { afterEach, expect, it, vi } from "vitest";
import { HttpContactService } from "./http-contact-service";
import { requestLifetime } from "./request-lifetime";

afterEach(() => {
	vi.unstubAllGlobals();
	vi.useRealTimers();
});
it("combines cancellation and deadline and releases its timer", () => {
	vi.useFakeTimers();
	const controller = new AbortController(),
		r = requestLifetime(controller.signal);
	controller.abort();
	expect(r.signal.aborted).toBe(true);
	r.dispose();
	expect(vi.getTimerCount()).toBe(0);
	const deadline = requestLifetime();
	vi.advanceTimersByTime(10000);
	expect(deadline.signal.reason.name).toBe("TimeoutError");
	deadline.dispose();
});
it("aborts fetch without reporting an outage and never retries the request", async () => {
	const controller = new AbortController();
	let actual: AbortSignal | undefined;
	const fetcher = vi.fn(
		(_url: string, init: RequestInit) =>
			new Promise<Response>((_resolve, reject) => {
				actual = init.signal ?? undefined;
				actual?.addEventListener("abort", () => reject(actual?.reason), {
					once: true,
				});
			}),
	);
	vi.stubGlobal("fetch", fetcher);
	const service = new HttpContactService();
	const request = service.list({ signal: controller.signal });
	controller.abort();
	await expect(request).rejects.toMatchObject({ name: "AbortError" });
	expect(actual?.aborted).toBe(true);
	expect(fetcher).toHaveBeenCalledTimes(1);
});
