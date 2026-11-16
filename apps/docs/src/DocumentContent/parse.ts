interface TextBlock {
	kind: "heading" | "paragraph" | "list" | "table";
	lines: string[];
	ordered?: boolean;
}
function parseDocument(markdown: string): TextBlock[] {
	const lines = markdown.split("\n");
	const blocks: TextBlock[] = [];
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i].trim();
		if (!line || line.startsWith("# ") || /^\*\*[^*]* · v/.test(line)) continue;
		if (line.startsWith("##")) {
			blocks.push({ kind: "heading", lines: [line.replace(/^#+\s*/, "")] });
			continue;
		}
		if (line.startsWith("|")) {
			const table = [line];
			while (lines[i + 1]?.trim().startsWith("|"))
				table.push(lines[++i].trim());
			blocks.push({
				kind: "table",
				lines: table.filter((row) => !/^\|[\s:|-]+\|$/.test(row)),
			});
			continue;
		}
		if (/^(?:- |\d+\. )/.test(line)) {
			const list = [line.replace(/^(?:- |\d+\. )/, "")];
			while (/^(?:- |\d+\. )/.test(lines[i + 1]?.trim() ?? ""))
				list.push(lines[++i].trim().replace(/^(?:- |\d+\. )/, ""));
			blocks.push({ kind: "list", lines: list, ordered: /^\d/.test(line) });
			continue;
		}
		const paragraph = [line];
		while (
			lines[i + 1]?.trim() &&
			!/^(?:#|\||- |\d+\. )/.test(lines[i + 1].trim())
		)
			paragraph.push(lines[++i].trim());
		blocks.push({ kind: "paragraph", lines: [paragraph.join(" ")] });
	}
	return blocks;
}
export { parseDocument };
