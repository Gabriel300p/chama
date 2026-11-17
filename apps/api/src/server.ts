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
	dismissSchema,
	finalizeSchema,
	reopenSchema,
	resetSchema,
} from "@chama/transport/protocol";
import {
	inviteInput,
	redeemInput,
	subscribeInput,
} from "@chama/transport/push-protocol";
import { ZodError } from "zod";
import type { PushDelivery } from "./push/delivery";
import { PushHub } from "./push/hub";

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
interface ServerOptions {
	store?: ContactStore;
	allowedOrigins?: string[];
	heartbeatMs?: number;
	publicMode?: boolean;
	maxContacts?: number;
	maxStreams?: number;
	push?: PushDelivery;
	now?: () => number;
	pushIntervalMs?: number;
}
function createContactServer({
	store,
	allowedOrigins = defaultOrigins,
	heartbeatMs = 15000,
	publicMode = false,
	maxContacts = 500,
	maxStreams = publicMode ? 200 : Number.POSITIVE_INFINITY,
	push,
	now = Date.now,
	pushIntervalMs = 5000,
}: ServerOptions = {}) {
	const sharedStore =
		store ??
		new ContactStore(
			undefined,
			publicMode ? maxContacts : Number.POSITIVE_INFINITY,
			now,
		);
	let writesSuspended = false;
	const assertWritable = () => {
		if (writesSuspended)
			throw new ContactServiceError(
				"Atualização em andamento. Seus campos foram preservados; consulte o estado antes de tentar novamente.",
				undefined,
				"unavailable",
			);
	};
	const readInput = async (req: IncomingMessage) => {
		assertWritable();
		const input = await body(req);
		assertWritable();
		return input;
	};
	const streams = new Set<ServerResponse>();
	const notifications = new PushHub(sharedStore, push, now);
	const pushTimer = setInterval(
		() => void notifications.sweep(),
		pushIntervalMs,
	);
	pushTimer.unref();
	let published = sharedStore.info();
	const publish = () => {
		const info = sharedStore.info();
		if (
			info.sessionId === published.sessionId &&
			info.revision === published.revision
		)
			return;
		published = info;
		for (const stream of streams)
			if (
				!stream.write(
					`id: ${info.sessionId}:${info.revision}\nevent: changed\ndata: ${JSON.stringify(info)}\n\n`,
				)
			)
				stream.destroy();
	};
	const settle = () => {
		if (!writesSuspended && sharedStore.expireReviews()) publish();
	};
	const reviewTimer = setInterval(settle, 60000);
	reviewTimer.unref();
	const heartbeat = setInterval(() => {
		for (const stream of streams)
			if (!stream.write(": heartbeat\n\n")) stream.destroy();
	}, heartbeatMs);
	heartbeat.unref();
	const server = createServer(async (req, res) => {
		res.setHeader("Date", new Date(now()).toUTCString());
		try {
			const url = new URL(req.url ?? "/", "http://localhost");
			settle();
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
						? { status: "ok", mode: "public", protocolVersion: 3 }
						: { status: "ok", ...sharedStore.info() },
				);
				return;
			}
			if (
				!url.pathname.startsWith("/api/push/") &&
				req.headers["x-chama-protocol"] !== "3" &&
				!(
					url.pathname === "/api/events" &&
					url.searchParams.get("protocol") === "3"
				)
			) {
				json(res, 426, {
					message:
						"O Chama foi atualizado. Recarregue esta página para continuar.",
					code: "unavailable",
				});
				return;
			}
			if (req.method === "POST" && url.pathname === "/api/demo/session") {
				await readInput(req);
				// Compatibility bootstrap: every device joins the same public operation.
				json(res, 200, sharedStore.info());
				return;
			}
			const contactStore = sharedStore;

			if (url.pathname.startsWith("/api/push/")) {
				if (
					req.method === "GET" &&
					url.pathname === "/api/push/configuration"
				) {
					json(res, 200, notifications.configuration());
					return;
				}
				if (req.method === "GET" && url.pathname === "/api/push/target") {
					json(
						res,
						200,
						notifications.target(
							url.searchParams.get("sessionId"),
							url.searchParams.get("contactId"),
						),
					);
					return;
				}
				if (req.method === "POST" && url.pathname === "/api/push/invitations") {
					const input = inviteInput.parse(await readInput(req));
					json(res, 201, notifications.invite(input.storeId, input.sessionId));
					return;
				}
				if (req.method === "POST" && url.pathname === "/api/push/redeem") {
					const input = redeemInput.parse(await readInput(req));
					json(res, 200, notifications.redeem(input.token));
					return;
				}
				const token = req.headers.authorization?.replace(/^Bearer /, "") ?? "";
				if (req.method === "GET" && url.pathname === "/api/push/device") {
					json(res, 200, notifications.status(token));
					return;
				}
				if (req.method === "POST" && url.pathname === "/api/push/subscribe") {
					const input = subscribeInput.parse(await readInput(req));
					json(res, 200, notifications.subscribe(token, input.subscription));
					return;
				}
				if (req.method === "POST" && url.pathname === "/api/push/unsubscribe") {
					await readInput(req);
					json(res, 200, notifications.unsubscribe(token));
					return;
				}
			}

			if (req.method === "GET" && url.pathname === "/api/settings") {
				json(res, 200, {
					...contactStore.info(),
					settings: contactStore.settings.read(),
				});
				return;
			}
			if (req.method === "POST" && url.pathname.startsWith("/api/settings/")) {
				if (url.pathname === "/api/settings/availability") {
					const input = availabilitySchema.parse(await readInput(req));
					contactStore.assertSession(input.sessionId);
					contactStore.settings.setAvailability(input);
				} else if (url.pathname === "/api/settings/attention") {
					const input = attentionSchema.parse(await readInput(req));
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
				publish();
				return;
			}
			if (req.method === "GET" && url.pathname === "/api/contacts") {
				json(res, 200, contactStore.snapshot());
				return;
			}
			if (req.method === "GET" && url.pathname === "/api/events") {
				if (streams.size >= maxStreams) {
					res.setHeader("Retry-After", "5");
					json(res, 503, {
						message:
							"Limite de conexões atingido. Tente novamente em instantes.",
						code: "unavailable",
					});
					return;
				}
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
				const input = createSchema.parse(await readInput(req));
				contactStore.assertSession(input.sessionId);
				const before = contactStore.revision;
				const contact = contactStore.create(
					input.storeId,
					input.data,
					input.operationId,
					input.allowDuplicate,
				);
				json(res, 201, { ...contactStore.info(), contact });
				if (before !== contactStore.revision) {
					publish();
					notifications.created(contact);
				}
				return;
			}
			const match = url.pathname.match(
				/^\/api\/contacts\/([^/]+)\/(confirm-return|finalize|dismiss|reopen)$/,
			);
			if (req.method === "POST" && match) {
				const before = contactStore.revision;
				const id = decodeURIComponent(match[1]);
				const raw = await readInput(req);
				const receipt =
					match[2] === "confirm-return"
						? contactStore.confirmReturn(id, confirmSchema.parse(raw))
						: match[2] === "finalize"
							? contactStore.finalize(id, finalizeSchema.parse(raw))
							: match[2] === "dismiss"
								? contactStore.dismiss(id, dismissSchema.parse(raw))
								: contactStore.reopen(id, reopenSchema.parse(raw));
				json(res, 200, { ...contactStore.info(), ...receipt });
				if (before !== contactStore.revision) publish();
				return;
			}
			if (
				req.method === "POST" &&
				/\/contacts\/[^/]+\/(confirm|returns)$/.test(url.pathname)
			) {
				json(res, 426, {
					message:
						"O Chama foi atualizado. Recarregue esta página para registrar o resultado do contato.",
					code: "unavailable",
				});
				return;
			}
			if (req.method === "POST" && url.pathname === "/api/demo/reset") {
				const input = resetSchema.parse(await readInput(req));
				contactStore.assertSession(input.sessionId);
				json(res, 200, contactStore.reset(input.mode));
				void notifications.sweep();
				publish();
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
					error.code === "unavailable"
						? 503
						: error.code === "capacity"
							? 429
							: error.code === "session_expired"
								? 410
								: error.code === "not_found"
									? 404
									: [
												"duplicate",
												"operation_conflict",
												"session_changed",
												"stale_contact",
												"reopen_expired",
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
		} finally {
			publish();
		}
	});
	server.on("close", () => {
		clearInterval(heartbeat);
		clearInterval(reviewTimer);
		clearInterval(pushTimer);
		notifications.close();
	});
	settle();
	return {
		server,
		suspendWrites: () => {
			writesSuspended = true;
			return sharedStore.handoffSnapshot();
		},
		resumeWrites: () => {
			writesSuspended = false;
		},
		store: sharedStore,
		notifications,
		close: async () => {
			for (const stream of streams) stream.end();
			await new Promise<void>((resolve, reject) =>
				server.close((error) => (error ? reject(error) : resolve())),
			);
		},
	};
}
export { createContactServer };
