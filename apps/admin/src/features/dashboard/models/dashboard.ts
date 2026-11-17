import {
	type Contact,
	contactMetrics,
	contactsInPeriod,
	dayKey,
	type Period,
	periodWindow,
	volumeSeries,
} from "@chama/domain";

interface StoreSummary {
	id: string;
	name: string;
	count: number;
	confirmed: number;
}

function summarizeStores(contacts: Contact[]): StoreSummary[] {
	const stores = new Map<string, StoreSummary>();
	for (const contact of contacts) {
		const store = stores.get(contact.storeId) ?? {
			id: contact.storeId,
			name: contact.store,
			count: 0,
			confirmed: 0,
		};
		store.count += 1;
		if (contact.status === "attended") store.confirmed += 1;
		stores.set(contact.storeId, store);
	}
	return [...stores.values()].sort(
		(a, b) => b.count - a.count || a.name.localeCompare(b.name),
	);
}

function dashboardPeriod(value: unknown): Period {
	return value === "7d" || value === "30d" ? value : "today";
}
function selectDashboard(
	contacts: Contact[],
	period: Period,
	now = new Date(),
) {
	const selected = contactsInPeriod(contacts, period, now);
	const pending = contacts
		.filter((contact) => contact.status === "pending")
		.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
	return {
		selected,
		metrics: contactMetrics(selected),
		pending,
		stores: summarizeStores(selected),
		volume: volumeSeries(selected, period, now),
		activity: selectActivity(contacts, period, now, 3),
	};
}
function selectActivity(
	contacts: Contact[],
	period: Period,
	now = new Date(),
	limit = Infinity,
) {
	const { start } = periodWindow(period, now);
	const begin = start.getTime(),
		end = now.getTime();
	const events = [];
	for (const contact of contacts) {
		let latest: Contact["events"][number] | undefined;
		for (const event of contact.events) {
			const stamp = Date.parse(event.at);
			if (event.kind === "notified" || !(stamp >= begin && stamp <= end))
				continue;
			if (
				!latest ||
				event.at > latest.at ||
				(event.at === latest.at &&
					event.kind === "confirmed" &&
					latest.kind !== "confirmed")
			)
				latest = event;
		}
		if (!latest) continue;
		events.push({
			...latest,
			id: `${contact.id}-${latest.kind}-${latest.at}`,
			contactId: contact.id,
			reference: contact.reference,
			storeId: contact.storeId,
			store: contact.store,
			courierId: contact.courierId,
			courier: contact.courier,
		});
		// The dashboard retains only its three visible events; the full activity selector remains available.
		if (Number.isFinite(limit)) {
			events.sort(compareActivity);
			if (events.length > limit) events.pop();
		}
	}
	return Number.isFinite(limit) ? events : events.sort(compareActivity);
}
function compareActivity(
	a: { at: string; contactId: string },
	b: { at: string; contactId: string },
) {
	return b.at.localeCompare(a.at) || a.contactId.localeCompare(b.contactId);
}

// Re-evaluate a snapshot only when eligibility, the day boundary or a chart hour changes.
// Waiting durations still use the live clock in the presentation components.
function dashboardTimeline(contacts: Contact[]) {
	return contacts
		.flatMap((contact) => [
			Date.parse(contact.createdAt),
			...contact.events
				.filter((event) => event.kind !== "notified")
				.map((event) => Date.parse(event.at)),
		])
		.filter(Number.isFinite)
		.sort((a, b) => a - b);
}
function dashboardEvaluationTime(
	timeline: number[],
	period: Period,
	now: Date,
) {
	const stamp = now.getTime();
	let low = 0,
		high = timeline.length;
	while (low < high) {
		const middle = Math.floor((low + high) / 2);
		if (timeline[middle] <= stamp) low = middle + 1;
		else high = middle;
	}
	const boundary =
		period === "today"
			? Math.floor(stamp / 3600000) * 3600000
			: periodWindow("today", now).start.getTime();
	return Math.max(boundary, timeline[low - 1] ?? -Infinity);
}

function groupActivity(events: ReturnType<typeof selectActivity>) {
	const groups = new Map<string, ReturnType<typeof selectActivity>>();
	for (const event of events) {
		const key = dayKey(event.at);
		const group = groups.get(key);
		if (group) group.push(event);
		else groups.set(key, [event]);
	}
	return Array.from(groups, ([day, items]) => ({ day, events: items }));
}
export {
	dashboardPeriod,
	selectDashboard,
	selectActivity,
	groupActivity,
	dashboardTimeline,
	dashboardEvaluationTime,
};
export type { StoreSummary };
