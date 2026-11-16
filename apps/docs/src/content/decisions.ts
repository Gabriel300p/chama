import rules from "../../../../regras.md?raw";

const DecisionIds = ["P01", "P02", "P03", "P04"];
const rows = rules
	.split("\n")
	.filter((line) => line.startsWith("|"))
	.map((line) =>
		line
			.split("|")
			.slice(1, -1)
			.map((cell) => cell.trim()),
	)
	.reverse();
const CanonicalDecisions = DecisionIds.flatMap((id) => {
	const row = rows.find((cells) => cells[0].split("/").includes(id));
	if (!row) return [];
	return [{ id, decision: row[1], impact: row.slice(2).join(" · ") }];
});
export { CanonicalDecisions };
