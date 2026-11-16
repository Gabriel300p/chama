interface TextBlock {
	kind: "heading" | "paragraph" | "list" | "table" | "code";
	lines: string[];
	ordered?: boolean;
	language?: string;
}
function parseDocument(markdown: string): TextBlock[] {
	const lines = markdown.split("\n");
	const blocks: TextBlock[] = [];
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i].trim();
		if (!line || line.startsWith("# ") || /^\*\*[^*]* · v/.test(line)) continue;
		if (line.startsWith("```")) {
			const language = line.slice(3).trim();
			const code: string[] = [];
			while (i + 1 < lines.length && !lines[i + 1].trim().startsWith("```"))
				code.push(lines[++i]);
			if (lines[i + 1]?.trim().startsWith("```")) i++;
			blocks.push({ kind: "code", lines: code, language });
			continue;
		}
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
			!/^(?:#|\||- |\d+\. |```)/.test(lines[i + 1].trim())
		)
			paragraph.push(lines[++i].trim());
		blocks.push({ kind: "paragraph", lines: [paragraph.join(" ")] });
	}
	return blocks;
}
export { parseDocument };
