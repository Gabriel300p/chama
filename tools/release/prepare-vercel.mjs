import { existsSync } from "node:fs";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const target = process.argv[2];
if (!["central", "loja", "entregador", "admin", "marca"].includes(target))
	throw new Error("Select a Chama release target");
const destination = resolve("output/deploy", target);
const previous = JSON.parse(await readFile("vercel.json", "utf8"));
const upstream = previous.rewrites.find(
	(rule) => rule.source === "/api/:path*",
)?.destination;
if (!upstream?.startsWith("https://"))
	throw new Error("Missing approved HTTPS API rewrite");
await rm(destination, { recursive: true, force: true });
await mkdir(resolve(destination, ".vercel/output"), { recursive: true });
await cp(
	resolve("output/releases", target),
	resolve(destination, ".vercel/output/static"),
	{ recursive: true },
);
// Keep the preceding immutable assets so an already-open page can finish lazy loading.
const retainedManifest = resolve(
	"output/previous-static",
	target,
	"manifest.json",
);
if (existsSync(retainedManifest)) {
	const assets = JSON.parse(await readFile(retainedManifest, "utf8"));
	const staticRoot = resolve(destination, ".vercel/output/static");
	for (const asset of assets) {
		if (
			!/^assets\/[A-Za-z0-9_.-]+-[A-Za-z0-9_-]{8,}\.[a-z0-9]+$/.test(asset.path)
		)
			throw new Error("Invalid retained asset path");
		const from = resolve("output/previous-static", target, asset.path);
		const to = resolve(staticRoot, asset.path);
		if (existsSync(to)) {
			if (!(await readFile(to)).equals(await readFile(from)))
				throw new Error("Immutable asset fingerprint collision");
		} else {
			await mkdir(resolve(staticRoot, "assets"), { recursive: true });
			await cp(from, to);
		}
	}
}
const routes = [
	{
		src: "/release.json",
		headers: { "Cache-Control": "no-store" },
		continue: true,
	},
	{
		src: "/api/(.*)",
		dest: upstream.replace(":path*", "$1"),
		headers: {
			"Cache-Control": "no-store",
			"x-vercel-enable-rewrite-caching": "0",
		},
	},
	{ handle: "filesystem" },
	...(target === "central"
		? ["loja", "entregador", "admin", "marca"].map((app) => ({
				src: `/${app}(?:/.*)?`,
				dest: `/${app}/index.html`,
			}))
		: []),
	{ src: "/.*", dest: "/index.html" },
];
await writeFile(
	resolve(destination, ".vercel/output/config.json"),
	JSON.stringify({ version: 3, routes }, null, 2),
);
console.log(destination);
