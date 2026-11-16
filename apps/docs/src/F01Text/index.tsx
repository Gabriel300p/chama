import { F01Explanations, F01Sheets } from "../content/f01";

function F01Text() {
	return (
		<details className="f01-text">
			<summary>Ler descrição completa sem interagir com o diagrama</summary>
			{F01Sheets.map((sheet) => (
				<section key={sheet.id}>
					<h3>
						{sheet.id} · {sheet.title}
					</h3>
					<p>{sheet.entry}</p>
					<ol>
						{sheet.nodes.map((node) => {
							const info = F01Explanations[node.id];
							return (
								<li key={node.id} data-text-node={node.id}>
									<h4>
										{sheet.lanes.find((lane) => lane.id === node.lane)?.label} —{" "}
										{node.label.replaceAll("\n", " ")}
									</h4>
									<p>{info?.detail}</p>
									{info?.rationale && <p>Por que assim: {info.rationale}</p>}
									{sheet.edges
										.filter((edge) => edge.source === node.id)
										.map((edge) => (
											<p key={edge.id} data-text-edge={edge.id}>
												{edge.label || "Em seguida"} →{" "}
												{sheet.nodes
													.find((item) => item.id === edge.target)
													?.label.replaceAll("\n", " ")}
												.
											</p>
										))}
									{info?.continuation && (
										<p>
											Continuidade: {info.continuation.label} (
											{info.continuation.sheet}).
										</p>
									)}
									{info?.rules && <p>Referências: {info.rules.join(" · ")}.</p>}
								</li>
							);
						})}
					</ol>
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
export { F01Text };
