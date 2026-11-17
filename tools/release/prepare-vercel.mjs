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
