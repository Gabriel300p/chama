const clock = new Intl.DateTimeFormat("pt-BR", {
	timeZone: "America/Sao_Paulo",
	hour: "2-digit",
	minute: "2-digit",
	hourCycle: "h23",
});
const calendar = new Intl.DateTimeFormat("pt-BR", {
	timeZone: "America/Sao_Paulo",
	day: "2-digit",
	month: "2-digit",
});

export function formatBrasiliaTime(value: string) {
	const date = new Date(value);
	return Number.isNaN(date.getTime()) ? "—" : clock.format(date);
}
export function formatBrasiliaDate(value: string) {
	const date = new Date(value);
	return Number.isNaN(date.getTime()) ? "—" : calendar.format(date);
}
