const date = new Intl.DateTimeFormat("pt-BR", {
	timeZone: "America/Sao_Paulo",
	day: "2-digit",
	month: "2-digit",
	year: "numeric",
	hour: "2-digit",
	minute: "2-digit",
});
function dateTime(value: string | number) {
	return date.format(new Date(value));
}
function waitingLabel(minutes: number) {
	if (minutes < 60) return `${minutes} min`;
	if (minutes < 1440)
		return `${Math.floor(minutes / 60)} h${minutes % 60 ? ` ${minutes % 60} min` : ""}`;
	return `${Math.floor(minutes / 1440)} d ${Math.floor((minutes % 1440) / 60)} h`;
}
const calendar = new Intl.DateTimeFormat("pt-BR", {
	timeZone: "America/Sao_Paulo",
	day: "numeric",
	month: "long",
	year: "numeric",
});
function calendarDate(value: string) {
	return calendar.format(new Date(value));
}
export { dateTime, waitingLabel, calendarDate };
