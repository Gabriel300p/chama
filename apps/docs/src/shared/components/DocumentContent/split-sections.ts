export interface DocumentSection {
	id: string;
	title: string;
	markdown: string;
}
/** H2s inside literal code are content, not page navigation. Existing unique anchors stay unchanged. */
export function splitSections(markdown: string): DocumentSection[] {
	const sections: { id: string; title: string; lines: string[] }[] = [];
	const used = new Set<string>();
	const nextSuffix = new Map<string, number>();
	let current: (typeof sections)[number] | undefined;
	let fenced = false;
	for (const line of markdown.split("\n")) {
		if (line.trim().startsWith("```")) fenced = !fenced;
		const heading = !fenced && /^## (.+)$/.exec(line);
		if (heading) {
			const title = heading[1].trim();
			const base =
				title
					.normalize("NFD")
					.replace(/[\u0300-\u036f]/g, "")
					.toLowerCase()
					.replace(/[^a-z0-9]+/g, "-")
					.replace(/^-|-$/g, "") || "secao";
			let id = base,
				suffix = nextSuffix.get(base) ?? 2;
			while (used.has(id)) id = `${base}-${suffix++}`;
			nextSuffix.set(base, suffix);
			used.add(id);
			current = { id, title, lines: [] };
			sections.push(current);
		} else if (current) current.lines.push(line);
	}
	return sections.map(({ lines, ...section }) => ({
		...section,
		markdown: lines.join("\n").trim(),
	}));
}
