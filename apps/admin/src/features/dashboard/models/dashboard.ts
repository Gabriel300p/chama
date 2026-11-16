import {
	type Contact,
	contactMetrics,
	contactsInPeriod,
	dayKey,
	inPeriod,
	type Period,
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
		activity: selectActivity(contacts, period, now).slice(0, 3),
	};
}
function selectActivity(contacts: Contact[], period: Period, now = new Date()) {
	return contacts
		.flatMap((contact) => {
			const event = contact.events
				.filter(
					(event) =>
						event.kind !== "notified" && inPeriod(event.at, period, now),
				)
				.sort(
					(a, b) =>
						b.at.localeCompare(a.at) ||
						(a.kind === "confirmed" ? -1 : b.kind === "confirmed" ? 1 : 0),
				)[0];
			return event
				? [
						{
							...event,
							id: `${contact.id}-${event.kind}-${event.at}`,
							contactId: contact.id,
							reference: contact.reference,
							storeId: contact.storeId,
							store: contact.store,
							courierId: contact.courierId,
							courier: contact.courier,
						},
					]
				: [];
		})
		.sort(
			(a, b) =>
				b.at.localeCompare(a.at) || a.contactId.localeCompare(b.contactId),
		);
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
export { dashboardPeriod, selectDashboard, selectActivity, groupActivity };
export type { StoreSummary };
