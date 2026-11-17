import rules from "../../../../../docs/product/rules.md?raw";

const DecisionIds = [
	"P01",
	"P04",
	"D04",
	"D25",
	"D26",
	"D33",
	"D34",
	"D35",
	"D36",
	"D37",
	"D38",
];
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
