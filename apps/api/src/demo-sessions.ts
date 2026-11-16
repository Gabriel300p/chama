import type { ServerResponse } from "node:http";
import { ContactServiceError } from "@chama/domain";
import { ContactStore } from "@chama/mock";

interface DemoRoom {
	id: string;
	store: ContactStore;
	streams: Set<ServerResponse>;
	lastActivity: number;
}
class DemoSessions {
	private rooms = new Map<string, DemoRoom>();
	private privateRoom: DemoRoom;
	constructor(
		private readonly options: {
			publicMode: boolean;
			store: ContactStore;
			idleMs: number;
			maxRooms: number;
			maxContacts: number;
			now: () => number;
		},
	) {
		this.privateRoom = this.make(options.store);
	}
	private make(store: ContactStore): DemoRoom {
		return {
			id: crypto.randomUUID(),
			store,
			streams: new Set(),
			lastActivity: this.options.now(),
		};
	}
	private cookieId(cookie?: string) {
		return cookie
			?.split(";")
			.map((value) => value.trim())
			.find((value) => value.startsWith("chama-demo="))
			?.slice("chama-demo=".length);
	}
	private expire(room: DemoRoom) {
		this.rooms.delete(room.id);
		for (const stream of room.streams) {
			stream.write("event: expired\ndata: {}\n\n");
			stream.end();
		}
		room.streams.clear();
	}
	sweep() {
		for (const room of this.rooms.values())
			if (this.options.now() - room.lastActivity >= this.options.idleMs)
				this.expire(room);
	}
	start(cookie?: string) {
		this.sweep();
		if (!this.options.publicMode) return this.privateRoom;
		const id = this.cookieId(cookie);
		let room = id ? this.rooms.get(id) : undefined;
		if (!room) {
			if (this.rooms.size >= this.options.maxRooms)
				throw new ContactServiceError(
					"A demonstração está ocupada. Tente novamente mais tarde.",
					undefined,
					"capacity",
				);
			room = this.make(new ContactStore(undefined, this.options.maxContacts));
			this.rooms.set(room.id, room);
		}
		room.lastActivity = this.options.now();
		return room;
	}
	resolve(cookie?: string) {
		if (!this.options.publicMode) return this.privateRoom;
		this.sweep();
		const id = this.cookieId(cookie);
		const room = id ? this.rooms.get(id) : undefined;
		if (!room)
			throw new ContactServiceError(
				"Sua demonstração expirou. Inicie uma nova para continuar.",
				undefined,
				"session_expired",
			);
		room.lastActivity = this.options.now();
		return room;
	}
	all() {
		return this.options.publicMode
			? [...this.rooms.values()]
			: [this.privateRoom];
	}
	close() {
		for (const room of this.all())
			for (const stream of room.streams) stream.end();
		this.rooms.clear();
	}
}
export { DemoSessions };
export type { DemoRoom };
