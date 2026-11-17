import type {
	DiagramExplanation,
	DiagramSheet,
} from "../content/diagram-types";
import { endpointLabel } from "../content/diagrams";
import { F01Explanations, F01Sheets } from "../content/f01";

function DiagramText({
	sheets = F01Sheets,
	explanations = F01Explanations,
}: {
	sheets?: DiagramSheet[];
	explanations?: Record<string, DiagramExplanation>;
}) {
	return (
		<details
			className={
				"f01-text diagram-text border-t [border-top-style:solid] border-t-(--border) py-4.5 px-0 [&_summary]:cursor-pointer [&_summary]:text-size-sm [&_summary]:underline [&_summary]:underline-offset-3 [&_section]:my-6 [&_section]:mx-0 [&_h3]:text-size-lg [&_h3]:font-semibold [&_h4]:font-semibold [&_ol]:pl-6 [&_li]:py-3.5 [&_li]:px-0 [&_li]:border-b [&_li]:[border-bottom-style:solid] [&_li]:border-b-(--border) [&_li]:my-3 [&_li]:mx-0"
			}
		>
			<summary>Ler descrição completa sem interagir com o diagrama</summary>
			{sheets.map((sheet) => (
				<section key={sheet.id}>
					<h3 className="themed:font-brand-heading themed:font-display">
						{sheet.id} · {sheet.title}
					</h3>
					<p>{sheet.entry}</p>
					{sheet.category === "blueprint" ? (
						<section
							className={
								"diagram-table focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-(--docs-focus) focus-visible:outline-offset-3 overflow-auto max-w-full [&_table]:w-full [&_table]:min-w-162.5 [&_table]:border-collapse [&_table]:text-size-sm [&_:is(th,_td)]:p-3.5 [&_:is(th,_td)]:border [&_:is(th,_td)]:border-solid [&_:is(th,_td)]:border-(--border) [&_:is(th,_td)]:align-top [&_:is(th,_td)]:text-left [&_th]:bg-(--secondary) rounded-lg"
							}
							aria-label="Blueprint: etapas e camadas"
							// biome-ignore lint/a11y/noNoninteractiveTabindex: horizontally scrollable blueprint needs keyboard access.
							tabIndex={0}
						>
							<table>
								<caption>Etapas e camadas do serviço</caption>
								<thead>
									<tr>
										<th scope="col">Camada</th>
										{sheet.nodes
											.filter((n) => n.id.startsWith("phase-"))
											.map((n) => (
												<th scope="col" key={n.id} data-text-node={n.id}>
													{n.label}
												</th>
											))}
									</tr>
								</thead>
								<tbody>
									{sheet.lanes.map((lane) => (
										<tr key={lane.id}>
											<th scope="row">{lane.label}</th>
											{sheet.nodes
												.filter((n) => n.lane === lane.id)
												.map((n) => (
													<td key={n.id} data-text-node={n.id}>
														{n.label}
													</td>
												))}
										</tr>
									))}
								</tbody>
							</table>
						</section>
					) : (
						<>
							<ol>
								{sheet.nodes
									.filter((node) => node.label)
									.map((node) => {
										const info =
											explanations[`${sheet.id}/${node.id}`] ??
											explanations[node.id];
										return (
											<li key={node.id} data-text-node={node.id}>
												<h4>
													{sheet.lanes.find((l) => l.id === node.lane)?.label}{" "}
													{node.label.replaceAll("\n", " ")}
												</h4>
												{info?.detail && <p>{info.detail}</p>}
												{info?.rationale && (
													<p>Por que assim: {info.rationale}</p>
												)}
												{info?.continuation && (
													<p>
														Continuidade: {info.continuation.label} (
														{info.continuation.sheet}).
													</p>
												)}
												{info?.rules && (
													<p>Referências: {info.rules.join(" · ")}.</p>
												)}
											</li>
										);
									})}
							</ol>
							<h4>
								{sheet.category === "sequence"
									? "Mensagens e linhas de vida"
									: "Conexões e condições"}
							</h4>
							<ol>
								{sheet.edges.map((edge) => {
									const start = sheet.nodes.find((n) => n.id === edge.source);
									const frame = sheet.nodes.find(
										(n) => n.id === "success-fragment",
									);
									const guarded =
										sheet.category === "sequence" &&
										frame &&
										start &&
										start.y >= frame.y &&
										start.y <= frame.y + frame.height;
									return (
										<li key={edge.id} data-text-edge={edge.id}>
											{guarded && (
												<strong>
													{
														sheet.nodes.find((n) => n.id === "success-guard")
															?.label
													}
													:{" "}
												</strong>
											)}
											{edge.endArrow === false ? "Linha de vida: " : ""}
											{endpointLabel(sheet, edge.source)} →{" "}
											{endpointLabel(sheet, edge.target)}
											{edge.label ? ` — ${edge.label}` : ""}.
										</li>
									);
								})}
							</ol>
						</>
					)}
					{sheet.annotations.map((note) => (
						<p key={note.id}>
							<strong>{note.title}: </strong>
							{note.body}
						</p>
					))}
				</section>
			))}
		</details>
	);
}
export { DiagramText };
