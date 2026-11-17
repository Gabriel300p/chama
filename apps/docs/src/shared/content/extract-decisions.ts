const DecisionIds = ["P01", "P02", "P03", "P04"] as const;

/** Read the adopted decisions from the canonical Markdown table; fail on drift. */
export function extractDecisions(markdown: string) {
	const rows = markdown
		.split("\n")
		.filter((line) => line.trim().startsWith("|"))
		.map((line) =>
			line
				.split("|")
				.slice(1, -1)
				.map((cell) => cell.trim()),
		);
	return DecisionIds.map((id) => {
		const matches = rows.filter(
			(cells) => cells[0].replaceAll("**", "").match(/^(P\d{2})\b/)?.[1] === id,
		);
		if (
			matches.length !== 1 ||
			matches[0].length !== 3 ||
			!matches[0][1] ||
			!matches[0][2]
		)
			throw new Error(
				`Decisão canônica ausente, duplicada ou incompleta: ${id}`,
			);
		return { id, decision: matches[0][1], impact: matches[0][2] };
	});
}
