import type { SearchDocument } from "./types";

function isDocument(value: unknown): value is SearchDocument {
	if (!value || typeof value !== "object") return false;
	const entry = value as Record<string, unknown>;
	return [
		"path",
		"pageTitle",
		"pageLabel",
		"category",
		"sectionId",
		"sectionTitle",
		"text",
	].every((key) => typeof entry[key] === "string");
}
export async function loadSearchIndex(
	url: string,
	signal: AbortSignal,
): Promise<SearchDocument[]> {
	const response = await fetch(url, { signal });
	if (!response.ok) throw new Error("Search index unavailable");
	const data: unknown = await response.json();
	if (!Array.isArray(data) || !data.length || !data.every(isDocument))
		throw new Error("Invalid search index");
	return data;
}
