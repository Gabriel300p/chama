import {
	type Contact,
	contactMetrics,
	contactsInPeriod,
	inPeriod,
	type Period,
} from "@chama/domain";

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
	return { selected, metrics: contactMetrics(selected), pending };
}
function selectActivity(contacts: Contact[], period: Period, now = new Date()) {
	return contacts
		.flatMap((contact) =>
			contact.events.map((event) => ({
				...event,
				id: `${contact.id}-${event.kind}-${event.at}`,
				reference: contact.reference,
				courier: contact.courier,
			})),
		)
		.filter((event) => inPeriod(event.at, period, now))
		.sort((a, b) => b.at.localeCompare(a.at));
}
export { dashboardPeriod, selectDashboard, selectActivity };
