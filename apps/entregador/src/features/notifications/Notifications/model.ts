import type { Contact } from "@chama/domain";

export type CourierNotice = {
	kind: "arrival" | "attention";
	identity: string;
	minutes?: number;
	id: string;
	contactId: string;
	createdAt: string;
	readAt: number | null;
};
export type Signal = {
	id: string;
	kind: "arrival" | "attention";
	contact: Pick<Contact, "id" | "storeId" | "store" | "reference">;
	minutes: number;
};
export type ToastBatch = {
	id: number;
	signals: Signal[];
	title: string;
	detail: string;
};
export type NotificationState = {
	initialized: boolean;
	observed: Record<string, boolean>;
	limits: Record<string, true>;
	notices: CourierNotice[];
	pending: Signal[];
	current: ToastBatch | null;
	phase: "idle" | "entering" | "visible" | "leaving" | "pulsing";
	serial: number;
	pulseId: number;
	announcement: string;
};
export type NotificationAction =
	| { type: "observe"; contacts: Contact[]; threshold: number; now: number }
	| { type: "read"; id: string; now: number }
	| { type: "flush" }
	| { type: "entered" | "dismiss" | "exited"; id: number }
	| { type: "pulseEnd" }
	| { type: "suspend" };

export const emptyNotifications: NotificationState = {
	initialized: false,
	observed: {},
	limits: {},
	notices: [],
	pending: [],
	current: null,
	phase: "idle",
	serial: 0,
	pulseId: 0,
	announcement: "",
};
const identity = (contact: Contact) => `${contact.id}@${contact.createdAt}`;
function mergeSignals(first: Signal[], second: Signal[]) {
	return [
		...new Map(
			[...first, ...second].map((signal) => [signal.id, signal]),
		).values(),
	];
}
export function describeBatch(
	signals: Signal[],
): Pick<ToastBatch, "title" | "detail"> {
	if (signals.length === 1) {
		const { contact, kind, minutes } = signals[0];
		return {
			title: kind === "arrival" ? "Novo contato" : "Tempo no limite",
			detail: `${contact.store} · Pedido ${contact.reference}${kind === "attention" ? ` · ${minutes} min` : ""}`,
		};
	}
	const arrivals = signals.filter((signal) => signal.kind === "arrival").length;
	const limits = signals.length - arrivals;
	return {
		title: "Novos avisos",
		detail: [
			arrivals
				? `${arrivals} ${arrivals === 1 ? "novo contato" : "novos contatos"}`
				: "",
			limits
				? `${limits} ${limits === 1 ? "pedido no limite" : "pedidos no limite"}`
				: "",
		]
			.filter(Boolean)
			.join(" e "),
	};
}

/** Pure transitions: observing query snapshots never performs presentation side effects. */
export function notificationReducer(
	state: NotificationState,
	action: NotificationAction,
): NotificationState {
	if (action.type === "observe") {
		const identities = new Set(action.contacts.map(identity));
		const retain = (key: string) => identities.has(key);
		const validSignal = (signal: Signal) =>
			retain(signal.id.replace(/:(arrival|attention)$/, ""));
		const observed = Object.fromEntries(
				Object.entries(state.observed).filter(([id]) => retain(id)),
			),
			limits = Object.fromEntries(
				Object.entries(state.limits).filter(([id]) => retain(id)),
			);
		const notices = state.notices.filter((notice) => retain(notice.identity)),
			signals: Signal[] = [];
		const pending = state.pending.filter(validSignal);
		const current = state.current?.signals.every(validSignal)
			? state.current
			: null;
		const phase =
			!current && ["entering", "visible", "leaving"].includes(state.phase)
				? "idle"
				: state.phase;
		let changed =
			!state.initialized ||
			notices.length !== state.notices.length ||
			Object.keys(observed).length !== Object.keys(state.observed).length ||
			pending.length !== state.pending.length ||
			current !== state.current;
		for (const contact of action.contacts) {
			const id = identity(contact);
			const known = Object.hasOwn(state.observed, id);
			const minutes = Math.max(
				0,
				Math.floor((action.now - Date.parse(contact.createdAt)) / 60000),
			);
			const overdue =
				contact.status === "pending" && minutes >= action.threshold;
			if (!known || observed[id] !== overdue) changed = true;
			observed[id] = overdue;
			if (!known && contact.status === "pending") {
				notices.push({
					id: `${id}:arrival`,
					identity: id,
					kind: "arrival",
					contactId: contact.id,
					createdAt: contact.createdAt,
					readAt: null,
				});
				if (state.initialized)
					signals.push({
						id: `${id}:arrival`,
						kind: "arrival",
						contact,
						minutes,
					});
			}
			if (overdue && !limits[id]) {
				limits[id] = true;
				notices.push({
					id: `${id}:attention`,
					identity: id,
					kind: "attention",
					minutes,
					contactId: contact.id,
					createdAt: new Date(
						Date.parse(contact.createdAt) + action.threshold * 60000,
					).toISOString(),
					readAt: null,
				});
				changed = true;
				// Keep overdue notices in the drawer without replaying old toasts on entry.
				if (known && !state.observed[id])
					signals.push({
						id: `${id}:attention`,
						kind: "attention",
						contact,
						minutes,
					});
			}
		}
		if (!changed && !signals.length) return state;
		return {
			...state,
			initialized: true,
			observed,
			limits,
			notices,
			pending: mergeSignals(pending, signals),
			current,
			phase: signals.length && phase === "pulsing" ? "idle" : phase,
		};
	}
	if (action.type === "read") {
		if (
			!state.notices.some(
				(notice) => notice.id === action.id && notice.readAt === null,
			)
		)
			return state;
		return {
			...state,
			notices: state.notices.map((notice) =>
				notice.id === action.id ? { ...notice, readAt: action.now } : notice,
			),
		};
	}
	if (action.type === "flush") {
		if (state.phase !== "idle" || !state.pending.length) return state;
		const current = {
			id: state.serial + 1,
			signals: state.pending,
			...describeBatch(state.pending),
		};
		return {
			...state,
			current,
			serial: current.id,
			pending: [],
			phase: "entering",
			announcement: `${current.title}. ${current.detail}`,
		};
	}
	if (action.type === "suspend") {
		if (state.phase === "idle") return state;
		return {
			...state,
			phase: "idle",
			current: null,
			announcement: "",
			pending:
				state.current && state.phase !== "pulsing"
					? mergeSignals(state.current.signals, state.pending)
					: state.pending,
		};
	}
	if (action.type === "pulseEnd")
		return state.phase === "pulsing"
			? { ...state, phase: "idle", current: null, announcement: "" }
			: state;
	if (state.current?.id !== action.id) return state;
	if (action.type === "entered" && state.phase === "entering")
		return { ...state, phase: "visible" };
	if (action.type === "dismiss" && state.phase === "visible")
		return { ...state, phase: "leaving" };
	if (action.type === "exited" && state.phase === "leaving") {
		return state.pending.length
			? { ...state, current: null, phase: "idle" }
			: { ...state, phase: "pulsing", pulseId: state.pulseId + 1 };
	}
	return state;
}
