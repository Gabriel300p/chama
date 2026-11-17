import { readFile, stat } from "node:fs/promises";
import { createServer, request } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const apiOrigin = process.env.CHAMA_QA_API_ORIGIN;
if (!apiOrigin)
	throw new Error("CHAMA_QA_API_ORIGIN is required for the isolated preview.");
const api = new URL(apiOrigin);
if (
	api.protocol !== "http:" ||
	!["127.0.0.1", "localhost"].includes(api.hostname)
)
	throw new Error("Architecture preview requires its own loopback API.");
const firstPort = Number(process.env.CHAMA_QA_PREVIEW_PORT ?? 49420);
const types = {
	".html": "text/html; charset=utf-8",
	".js": "text/javascript",
	".css": "text/css",
	".svg": "image/svg+xml",
	".png": "image/png",
	".jpg": "image/jpeg",
	".webp": "image/webp",
	".woff2": "font/woff2",
	".json": "application/json",
	".webmanifest": "application/manifest+json",
	".pdf": "application/pdf",
	".zip": "application/zip",
};
for (const [i, app] of [
	"loja",
	"entregador",
	"admin",
	"docs",
	"marca",
].entries()) {
	const base = resolve(root, "apps", app, "dist");
	const server = createServer(async (req, res) => {
		const pathname = new URL(req.url, "http://localhost").pathname;
		if (pathname.startsWith("/api/")) {
			const proxy = request(
				{
					hostname: "127.0.0.1",
					port: Number(api.port || 80),
					path: req.url,
					method: req.method,
					headers: { ...req.headers, host: api.host },
				},
				(response) => {
					res.writeHead(response.statusCode, response.headers);
					response.pipe(res);
				},
			);
			proxy.on("error", () => {
				if (!res.headersSent) res.writeHead(502);
				res.end();
			});
			req.pipe(proxy);
			res.on("close", () => proxy.destroy());
			return;
		}
		try {
			let file = resolve(base, `.${decodeURIComponent(pathname)}`);
			if (file !== base && !file.startsWith(base + sep)) {
				res.writeHead(403);
				res.end();
				return;
			}
			const found = await stat(file).catch(() => null);
			if (found?.isDirectory()) file = resolve(file, "index.html");
			else if (!found) {
				if (extname(pathname)) {
					res.writeHead(404);
					res.end();
					return;
				}
				file = resolve(base, "index.html");
			}
			const body = await readFile(file);
			res.writeHead(200, {
				"Content-Type": types[extname(file)] ?? "application/octet-stream",
				"Cache-Control": "no-store",
			});
			res.end(body);
		} catch {
			if (!res.headersSent) res.writeHead(404);
			res.end();
		}
	});
	server.listen(firstPort + i, "127.0.0.1", () =>
		console.log(app, firstPort + i),
	);
}
