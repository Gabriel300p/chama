import type { Contact } from "./index";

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
	return contacts.filter((contact) => inPeriod(contact.createdAt, period, now));
}
function contactMetrics(contacts: Contact[]) {
	const pending = contacts.filter((c) => c.status === "pending").length;
	const attended = contacts.filter((c) => c.status === "attended");
	const durations = attended.flatMap((c) =>
		c.attendedAt
			? [
					Math.max(
						0,
						(Date.parse(c.attendedAt) - Date.parse(c.createdAt)) / 60000,
					),
				]
			: [],
	);
	return {
		total: contacts.length,
		pending,
		attended: attended.length,
		averageMinutes: durations.length
			? Math.round(durations.reduce((a, b) => a + b, 0) / durations.length)
			: null,
	};
}
function volumeSeries(contacts: Contact[], period: Period, now = new Date()) {
	const { start, days } = periodWindow(period, now);
	const selected = contactsInPeriod(contacts, period, now);
	const length =
		period === "today" ? Number(HourFormatter.format(now)) + 1 : days;
	return Array.from({ length }, (_, index) => {
		const date = new Date(start.getTime() + index * 86400000);
		const key =
			period === "today" ? String(index).padStart(2, "0") : dayKey(date);
		const count = selected.filter(
			(c) =>
				(period === "today"
					? HourFormatter.format(new Date(c.createdAt))
					: dayKey(c.createdAt)) === key,
		).length;
		return {
			key,
			label:
				period === "today"
					? `${key}h`
					: new Intl.DateTimeFormat("pt-BR", {
							timeZone: TIME_ZONE,
							day: "2-digit",
							month: "2-digit",
						}).format(date),
			count,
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
