import type { Contact } from "./contracts";

function minutesWaiting(contact: Contact) {
	return Math.max(
		0,
		Math.floor((Date.now() - Date.parse(contact.createdAt)) / 60000),
	);
}
function formatPhone(phone: string) {
	return phone.replace(/^(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");
}
function timeLabel(date: string) {
	return new Date(date).toLocaleTimeString("pt-BR", {
		timeZone: "America/Sao_Paulo",
		hour: "2-digit",
		minute: "2-digit",
	});
}

export { minutesWaiting, formatPhone, timeLabel };
