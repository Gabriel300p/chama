import { InlineContent } from "../InlineContent";
import { parseDocument } from "./parse";

function DocumentContent({ markdown }: { markdown: string }) {
	return (
		<div className="document-content">
			{parseDocument(markdown).map((block) => {
				const key = block.lines.join("\n");
				if (block.kind === "code")
					return (
						<section
							key={key}
							className="document-code"
							aria-label={`Código ${block.language || "de exemplo"}`}
							// biome-ignore lint/a11y/noNoninteractiveTabindex: code examples can overflow and need keyboard scrolling.
							tabIndex={0}
						>
							<pre>
								<code>{block.lines.join("\n")}</code>
							</pre>
						</section>
					);
				if (block.kind === "heading")
					return <h3 key={key}>{block.lines[0]}</h3>;
				if (block.kind === "paragraph")
					return (
						<p key={key}>
							<InlineContent text={block.lines[0]} />
						</p>
					);
				if (block.kind === "list") {
					const List = block.ordered ? "ol" : "ul";
					return (
						<List key={key}>
							{block.lines.map((line) => (
								<li key={line}>
									<InlineContent text={line} />
								</li>
							))}
						</List>
					);
				}
				const rows = block.lines.map((line) =>
					line
						.split("|")
						.slice(1, -1)
						.map((cell) => cell.trim()),
				);
				return (
					<section
						key={key}
						className="diagram-table"
						aria-label={rows[0].join(", ")}
						// biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable source tables need keyboard access.
						tabIndex={0}
					>
						<table>
							<thead>
								<tr>
									{rows[0].map((cell) => (
										<th key={cell} scope="col">
											<InlineContent text={cell} />
										</th>
									))}
								</tr>
							</thead>
							<tbody>
								{rows.slice(1).map((row) => (
									<tr key={row.join("|")}>
										{row.map((cell, i) =>
											i === 0 ? (
												<th key={rows[0][i]} scope="row">
													<InlineContent text={cell} />
												</th>
											) : (
												<td key={rows[0][i]}>
													<InlineContent text={cell} />
												</td>
											),
										)}
									</tr>
								))}
							</tbody>
						</table>
					</section>
				);
			})}
		</div>
	);
}
export { DocumentContent };
