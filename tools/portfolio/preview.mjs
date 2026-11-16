import { readFile, stat } from "node:fs/promises";
import { createServer, request } from "node:http";
import { extname, resolve, sep } from "node:path";

const root = resolve(process.env.CHAMA_PORTFOLIO_ROOT ?? "output/portfolio");
const apiPort = Number(process.env.CHAMA_PORTFOLIO_API_PORT ?? 4331);
const previewPort = Number(process.env.CHAMA_PORTFOLIO_PREVIEW_PORT ?? 51925);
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
const server = createServer(async (req, res) => {
	const path = new URL(req.url ?? "/", "http://localhost").pathname;
	if (path.startsWith("/api/")) {
		const proxy = request(
			{
				hostname: "127.0.0.1",
				port: apiPort,
				path: req.url,
				method: req.method,
				headers: { ...req.headers, host: `127.0.0.1:${apiPort}` },
			},
			(response) => {
				res.writeHead(response.statusCode ?? 502, response.headers);
				response.pipe(res);
			},
		);
		proxy.on("error", () => {
			if (!res.headersSent && !res.destroyed) {
				res.writeHead(502);
				res.end("API indisponível");
			} else res.destroy();
		});
		req.pipe(proxy);
		res.on("close", () => proxy.destroy());
		return;
	}
	try {
		let file = resolve(root, `.${decodeURIComponent(path)}`);
		if (!file.startsWith(root + sep) && file !== root) {
			res.writeHead(403);
			res.end();
			return;
		}
		const found = await stat(file).catch(() => null);
		if (found?.isDirectory()) file = resolve(file, "index.html");
		else if (!found) {
			if (extname(path)) {
				res.writeHead(404);
				res.end();
				return;
			}
			const app = ["loja", "entregador", "admin", "marca"].find(
				(app) => path === `/${app}` || path.startsWith(`/${app}/`),
			);
			file = resolve(root, app ?? "", "index.html");
		}
		const contents = await readFile(file);
		res.writeHead(200, {
			"Content-Type": types[extname(file)] ?? "application/octet-stream",
			"Cache-Control": "no-store",
		});
		res.end(contents);
	} catch {
		if (!res.headersSent && !res.destroyed) {
			res.writeHead(404);
			res.end();
		} else res.destroy();
	}
});
server.listen(previewPort, "127.0.0.1", () =>
	console.log(`Portfolio preview: http://localhost:${previewPort}`),
);
