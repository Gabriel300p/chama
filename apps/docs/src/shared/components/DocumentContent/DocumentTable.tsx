import { InlineContent } from "../InlineContent";
import type { TextBlock } from "./types";
export function DocumentTable({
	block,
}: {
	block: Extract<TextBlock, { kind: "table" }>;
}) {
	return (
		<section
			className={
				"diagram-table focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-(--docs-focus) focus-visible:outline-offset-3 overflow-auto max-w-full [&_table]:w-full [&_table]:min-w-162.5 [&_table]:border-collapse [&_table]:text-size-sm [&_:is(th,_td)]:p-3.5 [&_:is(th,_td)]:border [&_:is(th,_td)]:border-solid [&_:is(th,_td)]:border-(--border) [&_:is(th,_td)]:align-top [&_:is(th,_td)]:text-left [&_th]:bg-(--secondary) rounded-lg"
			}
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
