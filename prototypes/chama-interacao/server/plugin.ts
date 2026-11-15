import type { IncomingMessage, ServerResponse } from "node:http";
import type { Plugin } from "vite";
import { z } from "zod";
import {
	API_PREFIX,
	AttendanceSchema,
	CreateSchema,
	RoleSchema,
} from "../src/domain/contracts";
import { PrototypeScenario, ScenarioError } from "./scenario";

const ControlSchema = z.object({
	action: z.enum(["reset", "seed", "pause", "fault"]),
	storeId: z.string().optional(),
	fault: z
		.enum(["none", "create", "uncertain", "attendance", "query"])
		.optional(),
});
async function readBody(request: IncomingMessage) {
	let body = "";
	for await (const chunk of request) {
		body += String(chunk);
		if (body.length > 20000)
			throw new ScenarioError("Solicitação muito grande.");
	}
	return JSON.parse(body || "{}") as unknown;
}
function mockPlugin(): Plugin {
	const scenario = new PrototypeScenario();
	function middleware(
		request: IncomingMessage,
		response: ServerResponse,
		next: () => void,
	) {
		const url = new URL(request.url ?? "/", "http://localhost");
		if (!url.pathname.startsWith(`${API_PREFIX}/`)) {
			next();
			return;
		}
		const send = (status: number, body: unknown) => {
			response.writeHead(status, {
				"content-type": "application/json; charset=utf-8",
				"cache-control": "no-store",
			});
			response.end(JSON.stringify(body));
		};
		void (async () => {
			try {
				if (
					request.method === "GET" &&
					url.pathname === `${API_PREFIX}/scenario`
				) {
					send(200, { success: true, data: scenario.getScenario() });
					return;
				}
				if (
					request.method === "GET" &&
					url.pathname === `${API_PREFIX}/contacts`
				) {
					const role = RoleSchema.parse(url.searchParams.get("role"));
					send(200, {
						success: true,
						data: scenario.list(
							role,
							url.searchParams.get("participant") ?? "",
						),
					});
					return;
				}
				// Atraso previsível de demonstração; as regras são revalidadas depois dele.
				const body = await readBody(request);
				await new Promise<void>((resolve) => setTimeout(resolve, 300));
				if (
					request.method === "POST" &&
					url.pathname === `${API_PREFIX}/contacts`
				) {
					send(200, {
						success: true,
						data: scenario.create(CreateSchema.parse(body)),
					});
					return;
				}
				const attendance = url.pathname.match(
					/^\/__prototype\/api\/contacts\/([^/]+)\/attendance$/,
				);
				if (request.method === "POST" && attendance) {
					send(200, {
						success: true,
						data: scenario.attend(attendance[1], AttendanceSchema.parse(body)),
					});
					return;
				}
				if (
					request.method === "POST" &&
					url.pathname === `${API_PREFIX}/control`
				) {
					send(200, {
						success: true,
						data: scenario.control(ControlSchema.parse(body)),
					});
					return;
				}
				send(404, { success: false, message: "Ação não encontrada." });
			} catch (error) {
				if (error instanceof ScenarioError) {
					send(error.status, {
						success: false,
						message: error.message,
						code: error.code,
						existingId: error.existingId,
					});
					return;
				}
				if (error instanceof z.ZodError) {
					send(400, {
						success: false,
						message: error.issues[0]?.message ?? "Confira os dados.",
						code: "VALIDATION",
					});
					return;
				}
				send(400, {
					success: false,
					message:
						"Não foi possível processar esta tentativa. Confira os dados.",
				});
			}
		})();
	}
	return {
		name: "chama-prototype-mock",
		configureServer(server) {
			server.middlewares.use(middleware);
		},
		configurePreviewServer(server) {
			server.middlewares.use(middleware);
		},
	};
}
export { mockPlugin };
