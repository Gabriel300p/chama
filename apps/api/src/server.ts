import {
	createServer,
	type IncomingMessage,
	type ServerResponse,
} from "node:http";
import { ContactServiceError } from "@chama/domain";
import { ContactStore } from "@chama/mock";
import {
	attentionSchema,
	availabilitySchema,
	confirmSchema,
	createSchema,
	resetSchema,
} from "@chama/transport/protocol";
import { ZodError } from "zod";
import { type DemoRoom, DemoSessions } from "./demo-sessions";

const defaultOrigins = [
	4320, 4321, 4322, 4420, 4421, 4422, 51917, 51921, 51922, 51923,
]
	.flatMap((port) => [`http://localhost:${port}`, `http://127.0.0.1:${port}`])
	.concat(
		[11443, 17443, 21443, 20443].map(
			(port) => `https://pure-pandora.tail323ebb.ts.net:${port}`,
		),
	);
async function body(req: IncomingMessage): Promise<unknown> {
	if (req.headers["content-type"]?.split(";")[0] !== "application/json")
		throw new ContactServiceError(
			"Envie os dados em JSON.",
			undefined,
			"validation",
		);
	const parts: Buffer[] = [];
	let size = 0;
	for await (const chunk of req) {
		size += chunk.length;
		if (size > 16384)
			throw new ContactServiceError(
				"Solicitação muito grande.",
				undefined,
				"validation",
			);
		parts.push(chunk);
	}
	try {
		return JSON.parse(Buffer.concat(parts).toString());
	} catch {
		throw new ContactServiceError("JSON inválido.", undefined, "validation");
	}
}
function json(res: ServerResponse, status: number, value: unknown) {
	res.writeHead(status, {
		"Content-Type": "application/json; charset=utf-8",
		"Cache-Control": "no-store",
	});
	res.end(JSON.stringify(value));
}
function createContactServer({
	store = new ContactStore(),
	allowedOrigins = defaultOrigins,
	heartbeatMs = 15000,
	publicMode = false,
	idleMs = 2 * 60 * 60 * 1000,
	maxRooms = 100,
	maxContacts = 500,
	secureCookies = true,
	now = Date.now,
} = {}) {
	const sessions = new DemoSessions({
		publicMode,
		store,
		idleMs,
		maxRooms,
		maxContacts,
		now,
	});
	const publish = (room: DemoRoom) => {
		const info = room.store.info();
		for (const stream of room.streams)
			if (
				!stream.write(
					`id: ${info.sessionId}:${info.revision}\nevent: changed\ndata: ${JSON.stringify(info)}\n\n`,
				)
			)
				stream.destroy();
	};
	const cookie = (res: ServerResponse, room: DemoRoom) => {
		if (publicMode)
			res.setHeader(
				"Set-Cookie",
				`chama-demo=${room.id}; Path=/api; HttpOnly; SameSite=Lax; Max-Age=${Math.ceil(idleMs / 1000)}${secureCookies ? "; Secure" : ""}`,
			);
	};
	const heartbeat = setInterval(() => {
		sessions.sweep();
		for (const room of sessions.all())
			for (const stream of room.streams) stream.write(": heartbeat\n\n");
	}, heartbeatMs);
	heartbeat.unref();
	const server = createServer(async (req, res) => {
		try {
			const url = new URL(req.url ?? "/", "http://localhost");
			if (req.headers.origin && !allowedOrigins.includes(req.headers.origin)) {
				json(res, 403, {
					message: "Origem não permitida.",
					code: "validation",
				});
				return;
			}
			if (req.method === "GET" && url.pathname === "/api/health") {
				json(
					res,
					200,
					publicMode
						? { status: "ok", mode: "public" }
						: { status: "ok", ...store.info() },
				);
				return;
			}
			if (req.method === "POST" && url.pathname === "/api/demo/session") {
				await body(req);
				const room = sessions.start(req.headers.cookie);
				cookie(res, room);
				json(res, 200, { ...room.store.info(), expiresAt: now() + idleMs });
				return;
			}
			const room = sessions.resolve(req.headers.cookie);
			const contactStore = room.store;
			const streams = room.streams;
			cookie(res, room);

			if (req.method === "GET" && url.pathname === "/api/settings") {
				json(res, 200, {
					...contactStore.info(),
					settings: contactStore.settings.read(),
				});
				return;
			}
			if (req.method === "POST" && url.pathname.startsWith("/api/settings/")) {
				if (url.pathname === "/api/settings/availability") {
					const input = availabilitySchema.parse(await body(req));
					contactStore.assertSession(input.sessionId);
					contactStore.settings.setAvailability(input);
				} else if (url.pathname === "/api/settings/attention") {
					const input = attentionSchema.parse(await body(req));
					contactStore.assertSession(input.sessionId);
					contactStore.settings.setAttentionMinutes(input.minutes);
				} else {
					json(res, 404, {
						message: "Operação não encontrada.",
						code: "not_found",
					});
					return;
				}
				contactStore.revision += 1;
				json(res, 200, {
					...contactStore.info(),
					settings: contactStore.settings.read(),
				});
				publish(room);
				return;
			}
			if (req.method === "GET" && url.pathname === "/api/contacts") {
				json(res, 200, contactStore.snapshot());
				return;
			}
			if (req.method === "GET" && url.pathname === "/api/events") {
				res.writeHead(200, {
					"Content-Type": "text/event-stream",
					"Cache-Control": "no-cache, no-transform",
					"X-Accel-Buffering": "no",
				});
				res.flushHeaders();
				streams.add(res);
				res.write("retry: 1000\n\n");
				const info = contactStore.info();
				res.write(
					`id: ${info.sessionId}:${info.revision}\nevent: changed\ndata: ${JSON.stringify(info)}\n\n`,
				);
				res.on("close", () => streams.delete(res));
				return;
			}
			if (req.method === "POST" && url.pathname === "/api/contacts") {
				const input = createSchema.parse(await body(req));
				contactStore.assertSession(input.sessionId);
				const before = contactStore.revision;
				const contact = contactStore.create(
					input.storeId,
					input.data,
					input.operationId,
					input.allowDuplicate,
				);
				json(res, 201, { ...contactStore.info(), contact });
				if (before !== contactStore.revision) publish(room);
				return;
			}
			const match = url.pathname.match(/^\/api\/contacts\/([^/]+)\/confirm$/);
			if (req.method === "POST" && match) {
				const input = confirmSchema.parse(await body(req));
				contactStore.assertSession(input.sessionId);
				const before = contactStore.revision;
				const contact = contactStore.confirm(
					decodeURIComponent(match[1]),
					input.courierId,
				);
				json(res, 200, { ...contactStore.info(), contact });
				if (before !== contactStore.revision) publish(room);
				return;
			}
			if (req.method === "POST" && url.pathname === "/api/demo/reset") {
				const input = resetSchema.parse(await body(req));
				contactStore.assertSession(input.sessionId);
				json(res, 200, contactStore.reset(input.mode));
				publish(room);
				return;
			}
			json(res, 404, {
				message: "Operação não encontrada.",
				code: "not_found",
			});
		} catch (error) {
			if (res.headersSent) {
				res.destroy();
				return;
			}
			if (error instanceof ZodError) {
				json(res, 400, {
					message: error.issues[0]?.message ?? "Confira os dados.",
					code: "validation",
				});
				return;
			}
			if (error instanceof ContactServiceError) {
				const status =
					error.code === "capacity"
						? 429
						: error.code === "session_expired"
							? 410
							: error.code === "not_found"
								? 404
								: [
											"duplicate",
											"operation_conflict",
											"session_changed",
										].includes(error.code)
									? 409
									: 400;
				json(res, status, {
					message: error.message,
					code: error.code,
					existingId: error.existingId,
				});
				return;
			}
			console.error("Falha na API Chama", error);
			json(res, 500, {
				message: "Não foi possível concluir. Tente novamente.",
				code: "unavailable",
			});
		}
	});
	server.on("close", () => clearInterval(heartbeat));
	return {
		server,
		store,
		close: async () => {
			sessions.close();
			await new Promise<void>((resolve, reject) =>
				server.close((error) => (error ? reject(error) : resolve())),
			);
		},
	};
}
export { createContactServer };
