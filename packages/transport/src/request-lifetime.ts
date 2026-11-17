/** Compose caller cancellation and the existing deadline without AbortSignal.any. */
export function requestLifetime(caller?: AbortSignal) {
	const controller = new AbortController();
	const cancel = () =>
		controller.abort(
			caller?.reason ?? new DOMException("Cancelled", "AbortError"),
		);
	if (caller?.aborted) cancel();
	else caller?.addEventListener("abort", cancel, { once: true });
	const timeout = setTimeout(
		() =>
			controller.abort(new DOMException("Deadline exceeded", "TimeoutError")),
		10000,
	);
	return {
		signal: controller.signal,
		dispose() {
			clearTimeout(timeout);
			caller?.removeEventListener("abort", cancel);
		},
	};
}
