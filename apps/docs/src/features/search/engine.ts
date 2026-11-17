import type { SearchDocument, SearchResult } from "./types";

export const normalize = (text: string) =>
	text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("pt-BR");
const words = (text: string) =>
	Array.from(text.matchAll(/[\p{L}\p{N}\p{M}]+/gu), (match) => ({
		text: match[0],
		start: match.index,
		normalized: normalize(match[0]),
	}));
export function queryTerms(query: string): string[] {
	return [
		...new Set(
			words(query.slice(0, 120))
				.map((word) => word.normalized)
				.filter(Boolean),
		),
	];
}
const matches = (word: string, term: string) =>
	term === "ia" ? word === term : word.startsWith(term);
export function matchRanges(
	text: string,
	query: string,
): { start: number; end: number }[] {
	const terms = queryTerms(query);
	return words(text)
		.filter((word) => terms.some((term) => matches(word.normalized, term)))
		.map((word) => ({ start: word.start, end: word.start + word.text.length }));
}
function excerpt(text: string, query: string): string {
	const start = matchRanges(text, query)[0]?.start ?? 0;
	const from = start > 75 ? text.lastIndexOf(" ", start - 60) + 1 : 0;
	let to = Math.min(text.length, from + 190);
	if (to < text.length) to = text.lastIndexOf(" ", to);
	return `${from ? "… " : ""}${text.slice(from, to)}${to < text.length ? " …" : ""}`;
}
export function createSearchEngine(documents: readonly SearchDocument[]) {
	const entries = documents.map((document, order) => ({
		document,
		order,
		title: words(`${document.pageTitle} ${document.pageLabel}`).map(
			(word) => word.normalized,
		),
		section: words(document.sectionTitle).map((word) => word.normalized),
		category: words(document.category).map((word) => word.normalized),
		body: new Set(words(document.text).map((word) => word.normalized)),
	}));
	return (
		query: string,
		limit = 12,
	): { results: SearchResult[]; total: number } => {
		const terms = queryTerms(query);
		if (normalize(query.trim()).length < 2 || !terms.length)
			return { results: [], total: 0 };
		const ranked: (Omit<SearchResult, "excerpt"> & { order: number })[] = [];
		for (const { document, order, title, section, category, body } of entries) {
			let score = 0;
			for (const term of terms) {
				const has = (values: Iterable<string>) => {
					for (const word of values) if (matches(word, term)) return true;
					return false;
				};
				const weight =
					(has(title) ? 12 : 0) +
					(has(section) ? 8 : 0) +
					(has(category) ? 2 : 0) +
					(has(body) ? 1 : 0);
				if (!weight) {
					score = 0;
					break;
				}
				score += weight;
			}
			if (!score) continue;
			// A title-only result should land at the opening, rather than repeat every section.
			if (!document.sectionId) score += 1;
			ranked.push({
				...document,
				key: `${document.path}#${document.sectionId}`,
				score,
				order,
			});
		}
		ranked.sort((a, b) => b.score - a.score || a.order - b.order);
		const perPage = new Map<string, number>();
		const passages: (typeof ranked)[] = [[], [], []];
		for (const result of ranked) {
			const count = perPage.get(result.path) ?? 0;
			perPage.set(result.path, count + 1);
			if (count < passages.length) passages[count].push(result);
		}
		// Show each page's best passage before repeating a page's other sections.
		const varied = passages.flat();
		return {
			results: varied
				.slice(0, limit)
				.map((result) => ({ ...result, excerpt: excerpt(result.text, query) })),
			total: ranked.length,
		};
	};
}
