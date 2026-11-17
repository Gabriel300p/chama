import type { Contact } from "./contracts";

type Period = "today" | "7d" | "30d";
const TIME_ZONE = "America/Sao_Paulo";
const DayFormatter = new Intl.DateTimeFormat("en-CA", {
	timeZone: TIME_ZONE,
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
});
const HourFormatter = new Intl.DateTimeFormat("en-GB", {
	timeZone: TIME_ZONE,
	hour: "2-digit",
	hourCycle: "h23",
});
const LabelFormatter = new Intl.DateTimeFormat("pt-BR", {
	timeZone: TIME_ZONE,
	day: "2-digit",
	month: "2-digit",
});
function dayKey(value: Date | string) {
	return DayFormatter.format(new Date(value));
}
function periodWindow(period: Period, now = new Date()) {
	const count = { today: 1, "7d": 7, "30d": 30 }[period];
	const today = new Date(`${dayKey(now)}T00:00:00-03:00`);
	const start = new Date(today.getTime() - (count - 1) * 86400000);
	return { start, end: now, days: count };
}
function inPeriod(value: string, period: Period, now = new Date()) {
	const { start, end } = periodWindow(period, now);
	const stamp = Date.parse(value);
	return stamp >= start.getTime() && stamp <= end.getTime();
}
function contactsInPeriod(
	contacts: Contact[],
	period: Period,
	now = new Date(),
) {
	const { start, end } = periodWindow(period, now);
	const begin = start.getTime(),
		finish = end.getTime();
	return contacts.filter((contact) => {
		const stamp = Date.parse(contact.createdAt);
		return stamp >= begin && stamp <= finish;
	});
}
function contactMetrics(contacts: Contact[]) {
	let pending = 0,
		attended = 0,
		dismissed = 0,
		awaitingStore = 0,
		closed = 0,
		durationTotal = 0,
		durationCount = 0;
	for (const contact of contacts) {
		if (contact.status === "pending") pending += 1;
		else if (contact.status === "awaiting_store") awaitingStore += 1;
		else closed += 1;
		if (contact.courierConfirmedAt) {
			attended += 1;
			durationTotal += Math.max(
				0,
				(Date.parse(contact.courierConfirmedAt) -
					Date.parse(contact.createdAt)) /
					60000,
			);
			durationCount += 1;
		}
		if (
			contact.closureKind === "store_dismissed" ||
			contact.closureKind === "legacy_dismissed"
		)
			dismissed += 1;
	}
	return {
		dismissed,
		awaitingStore,
		closed,
		total: contacts.length,
		pending,
		attended,
		averageMinutes: durationCount
			? Math.round(durationTotal / durationCount)
			: null,
	};
}

function volumeSeries(contacts: Contact[], period: Period, now = new Date()) {
	const { start, days } = periodWindow(period, now);
	const begin = start.getTime(),
		end = now.getTime();
	const counts = new Map<string, number>();
	for (const contact of contacts) {
		const stamp = Date.parse(contact.createdAt);
		if (!(stamp >= begin && stamp <= end)) continue;
		const key =
			period === "today"
				? HourFormatter.format(new Date(stamp))
				: dayKey(contact.createdAt);
		counts.set(key, (counts.get(key) ?? 0) + 1);
	}
	const length =
		period === "today" ? Number(HourFormatter.format(now)) + 1 : days;
	return Array.from({ length }, (_, index) => {
		const date = new Date(begin + index * 86400000);
		const key =
			period === "today" ? String(index).padStart(2, "0") : dayKey(date);
		return {
			key,
			label: period === "today" ? `${key}h` : LabelFormatter.format(date),
			count: counts.get(key) ?? 0,
		};
	});
}

export {
	TIME_ZONE,
	dayKey,
	periodWindow,
	inPeriod,
	contactsInPeriod,
	contactMetrics,
	volumeSeries,
};
export type { Period };
