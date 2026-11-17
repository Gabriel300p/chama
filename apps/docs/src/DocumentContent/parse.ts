import type { TextBlock } from "./types";
/** Small Markdown subset. Positions are identities, so repeated content is still distinct. */
export function parseDocument(markdown: string): TextBlock[] {
	const lines = markdown.split("\n");
	const blocks: TextBlock[] = [];
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i].trim();
		const id = `block-${i + 1}`;
		if (!line || line.startsWith("# ") || /^\*\*[^*]* · v/.test(line)) continue;
		if (line.startsWith("```")) {
			const language = line.slice(3).trim(),
				code: string[] = [];
			while (i + 1 < lines.length && !lines[i + 1].trim().startsWith("```"))
				code.push(lines[++i]);
			if (lines[i + 1]?.trim().startsWith("```")) i++;
			blocks.push({ id, kind: "code", lines: code, language });
			continue;
		}
		if (line.startsWith("##")) {
			blocks.push({ id, kind: "heading", lines: [line.replace(/^#+\s*/, "")] });
			continue;
		}
		if (line.startsWith("|")) {
			const table = [{ text: line, sourceLine: i + 1 }];
			while (lines[i + 1]?.trim().startsWith("|")) {
				i++;
				table.push({ text: lines[i].trim(), sourceLine: i + 1 });
			}
			const sourceRows = table.filter(
				(row) => !/^\|[\s:|-]+\|$/.test(row.text),
			);
			const rows = sourceRows.map((row) => ({
				id: `line-${row.sourceLine}`,
				cells: row.text
					.split("|")
					.slice(1, -1)
					.map((text, column) => ({
						id: `line-${row.sourceLine}-column-${column + 1}`,
						text: text.trim(),
					})),
			}));
			blocks.push({
				id,
				kind: "table",
				lines: sourceRows.map((row) => row.text),
				header: rows[0],
				rows: rows.slice(1),
			});
			continue;
		}
		if (/^(?:- |\d+\. )/.test(line)) {
			const items = [
				{ id: `line-${i + 1}`, text: line.replace(/^(?:- |\d+\. )/, "") },
			];
			while (/^(?:- |\d+\. )/.test(lines[i + 1]?.trim() ?? "")) {
				i++;
				items.push({
					id: `line-${i + 1}`,
					text: lines[i].trim().replace(/^(?:- |\d+\. )/, ""),
				});
			}
			blocks.push({
				id,
				kind: "list",
				lines: items.map((item) => item.text),
				items,
				ordered: /^\d/.test(line),
			});
			continue;
		}
		const paragraph = [line];
		while (
			lines[i + 1]?.trim() &&
			!/^(?:#|\||- |\d+\. |```)/.test(lines[i + 1].trim())
		)
			paragraph.push(lines[++i].trim());
		blocks.push({ id, kind: "paragraph", lines: [paragraph.join(" ")] });
	}
	return blocks;
}
