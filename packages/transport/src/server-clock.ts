class ServerClock {
	private observed: { time: number; observedAt: number } | undefined;
	now() {
		return this.observed
			? this.observed.time +
					Math.max(0, performance.now() - this.observed.observedAt)
			: Date.now();
	}
	observe(date: string | null) {
		const stamp = date ? Date.parse(date) : NaN;
		if (!Number.isFinite(stamp)) return;
		// HTTP Date has second precision. Include its whole second so a newly
		// accepted contact is never filtered out because of fractional rounding.
		const time = Math.max(stamp + 1000, this.observed ? this.now() : -Infinity);
		this.observed = { time, observedAt: performance.now() };
	}
}
export { ServerClock };
