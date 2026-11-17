import { InlineContent } from "../InlineContent";
import type { TextBlock } from "./types";
export function DocumentTable({
	block,
}: {
	block: Extract<TextBlock, { kind: "table" }>;
}) {
	return (
		<section
			className="diagram-table"
			aria-label={block.header.cells.map((cell) => cell.text).join(", ")}
			// biome-ignore lint/a11y/noNoninteractiveTabindex: source tables can overflow and need keyboard scrolling.
			tabIndex={0}
		>
			<table>
				<thead>
					<tr>
						{block.header.cells.map((cell) => (
							<th key={cell.id} scope="col">
								<InlineContent text={cell.text} />
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{block.rows.map((row) => (
						<tr key={row.id}>
							{row.cells.map((cell, column) =>
								column === 0 ? (
									<th key={cell.id} scope="row">
										<InlineContent text={cell.text} />
									</th>
								) : (
									<td key={cell.id}>
										<InlineContent text={cell.text} />
									</td>
								),
							)}
						</tr>
					))}
				</tbody>
			</table>
		</section>
	);
}
