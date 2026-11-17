import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";
import { createServer } from "vite";

// jsdom is an existing dev dependency; this projection needs only its DOM contract.
const { JSDOM } = createRequire(import.meta.url)("jsdom") as {
	JSDOM: new (
		html: string,
	) => {
		window: {
			document: Document;
			NodeFilter: { SHOW_TEXT: number };
			close(): void;
		};
	};
};

import type { SearchDocument } from "../../src/features/search/types";

const root = fileURLToPath(new URL("../../", import.meta.url));
const virtualId = "virtual:central-search-index";
const resolvedId = `\0${virtualId}`;
// Only interactive subtrees without editorial copy are omitted from the projection.
const excludedModules: Record<string, string> = {
	"shared/components/BrandMotion/LogoAnimation.tsx":
		"export const LogoAnimation = () => null;",
	"shared/components/ThemeTokens.tsx": "export const ThemeTokens = () => null;",
	"app/pages/LibraryPage/demo-registry.ts":
		"export const DemoComponents = { get: () => () => null };",
	"app/pages/TechnicalPage/TechnicalArchive.tsx":
		"export const TechnicalArchive = () => null;",
	"app/pages/CourierEvolutionPage/RevisionArchive.tsx":
		"export const RevisionArchive = () => null;",
	"shared/components/DiagramExplorer/DiagramExplorer.tsx":
		"export const DiagramExplorer = () => null;",
};
const clean = (text: string | null | undefined) =>
	(text ?? "").replace(/\s+/g, " ").trim();

export function extractDocuments(
	html: string,
	page: { path: string; label: string; category: string },
): SearchDocument[] {
	const dom = new JSDOM(html);
	try {
		const document = dom.window.document;
		document
			.querySelectorAll(
				'nav, aside, .docs-mobile-toc, button, input, select, textarea, svg, script, style, pre, [aria-hidden="true"], [data-search-exclude], [data-component-demo], #demo, #source',
			)
			.forEach((node) => {
				node.remove();
			});
		const pageTitle =
			clean(document.querySelector("h1")?.textContent) || page.label;
		const groups = new Map<string, { title: string; parts: string[] }>();
		groups.set("", { title: "", parts: [] });
		// Text nodes avoid duplicate excerpts from nested lists, tables and paragraphs.
		const walker = document.createTreeWalker(
			document.body,
			dom.window.NodeFilter.SHOW_TEXT,
		);
		for (let node = walker.nextNode(); node; node = walker.nextNode()) {
			if (node.parentElement?.closest("h1, .docs-eyebrow")) continue;
			const text = clean(node.textContent);
			if (!text) continue;
			const parent = node.parentElement;
			const section = parent?.closest(
				"section[id], section[aria-labelledby], details[id], [data-search-section][id]",
			);
			const id =
				section?.id ||
				section?.getAttribute("aria-labelledby")?.split(" ")[0] ||
				"";
			if (!groups.has(id))
				groups.set(id, {
					title:
						clean(section?.querySelector("h2, h3, dt, summary")?.textContent) ||
						clean(section?.getAttribute("aria-label") ?? null),
					parts: [],
				});
			const heading = parent?.closest("h2, h3, dt, summary");
			if (heading && clean(heading.textContent) === groups.get(id)?.title)
				continue;
			groups.get(id)?.parts.push(text);
		}
		return Array.from(groups, ([sectionId, group]) => ({
			path: page.path,
			pageTitle,
			pageLabel: page.label,
			category: page.category,
			sectionId,
			sectionTitle: group.title,
			text: clean(group.parts.join(" ").replace(/\s+([.,;:!?])/g, "$1")),
		})).filter((entry) => entry.text.length > 0);
	} finally {
		dom.window.close();
	}
}

async function generate(
	watch: (file: string) => void,
): Promise<SearchDocument[]> {
	const renderer = await createServer({
		configFile: false,
		optimizeDeps: { noDiscovery: true, include: [], entries: [] },
		root,
		publicDir: false,
		logLevel: "error",
		server: { middlewareMode: true, watch: null },
		ssr: { noExternal: [/^@chama\//, "@tanstack/react-router"] },
		plugins: [
			{
				name: "central-editorial-projection",
				enforce: "pre",
				resolveId(id) {
					if (id === "@tanstack/react-router")
						return fileURLToPath(new URL("./router.tsx", import.meta.url));
				},
				load(id) {
					return Object.entries(excludedModules).find(([suffix]) =>
						id.endsWith(`/src/${suffix}`),
					)?.[1];
				},
			},
		],
	});
	try {
		const { pages, renderPage } = (await renderer.ssrLoadModule(
			"/tools/search/render.tsx",
		)) as typeof import("./render");
		const documents: SearchDocument[] = [];
		for (const page of pages) {
			try {
				documents.push(...extractDocuments(await renderPage(page), page));
			} catch (cause) {
				throw new Error(`Não foi possível indexar ${page.path}`, { cause });
			}
		}
		for (const file of renderer.moduleGraph.fileToModulesMap.keys())
			watch(file);
		if (new Set(documents.map((entry) => entry.path)).size !== pages.length)
			throw new Error("Índice incompleto: há páginas sem conteúdo.");
		return documents;
	} finally {
		await renderer.close();
	}
}

export function centralSearchIndex(): Plugin {
	let pending: Promise<SearchDocument[]> | undefined;
	let serving = false;
	const dependencies = new Set<string>();
	return {
		name: "central-search-index",
		configResolved(config) {
			serving = config.command === "serve";
		},
		configureServer(server) {
			server.middlewares.use(
				"/__central/search-index.json",
				async (_request, response) => {
					try {
						pending ??= generate((file) => {
							dependencies.add(file);
							server.watcher.add(file);
						});
						response.setHeader(
							"Content-Type",
							"application/json; charset=utf-8",
						);
						response.setHeader("Cache-Control", "no-store");
						response.end(JSON.stringify(await pending));
					} catch {
						pending = undefined;
						response.statusCode = 500;
						response.end("Index unavailable");
					}
				},
			);
		},
		resolveId(id) {
			if (id === virtualId) return resolvedId;
		},
		async load(id) {
			if (id !== resolvedId) return;
			if (serving) return 'export default "/__central/search-index.json";';
			pending ??= generate((file) => {
				dependencies.add(file);
				this.addWatchFile(file);
			});
			try {
				const reference = this.emitFile({
					type: "asset",
					name: "central-search-index.json",
					source: JSON.stringify(await pending),
				});
				return `export default import.meta.ROLLUP_FILE_URL_${reference};`;
			} catch (error) {
				pending = undefined;
				throw error;
			}
		},
		handleHotUpdate({ file, server }) {
			if (!dependencies.has(file)) return;
			pending = undefined;
			const module = server.moduleGraph.getModuleById(resolvedId);
			if (module) server.moduleGraph.invalidateModule(module);
			server.ws.send({ type: "full-reload" });
		},
	};
}
