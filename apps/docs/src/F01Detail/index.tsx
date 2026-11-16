import { Button } from "@chama/ui";
import { Link } from "@tanstack/react-router";
import { F01Explanations } from "../content/f01";
import type { DiagramSheet } from "../content/f01-types";

function F01Detail({
	sheet,
	selected,
	navigate,
	panelId,
}: {
	sheet: DiagramSheet;
	selected: string;
	navigate: (sheet: string, node: string) => void;
	panelId: string;
}) {
	const node =
		sheet.nodes.find((item) => item.id === selected) ?? sheet.nodes[0];
	const explanation = F01Explanations[node.id];
	const outgoing = sheet.edges.filter((edge) => edge.source === node.id);
	return (
		<aside
			className="f01-detail"
			id={panelId}
			aria-label="Detalhe do nó selecionado"
			aria-live="polite"
		>
			<p className="f01-detail-context">
				{sheet.id} · {sheet.lanes.find((lane) => lane.id === node.lane)?.label}
			</p>
			<h3>{node.label.replaceAll("\n", " ")}</h3>
			<p>{explanation?.detail}</p>
			{explanation?.rationale && (
				<>
					<h4>Por que assim</h4>
					<p>{explanation.rationale}</p>
				</>
			)}
			{outgoing.length > 0 && (
				<>
					<h4>Caminhos de saída</h4>
					<ul className="f01-branches">
						{outgoing.map((edge) => (
							<li key={edge.id}>
								<button
									type="button"
									onClick={() => navigate(sheet.id, edge.target)}
								>
									{edge.label && <strong>{edge.label} → </strong>}
									{sheet.nodes
										.find((item) => item.id === edge.target)
										?.label.replaceAll("\n", " ")}
								</button>
							</li>
						))}
					</ul>
				</>
			)}
			{explanation?.continuation && (
				<Button
					variant="outline"
					onClick={() => {
						const target = explanation.continuation;
						if (target) navigate(target.sheet, target.node);
					}}
				>
					{explanation.continuation.label} →
				</Button>
			)}
			{explanation?.rules && (
				<p className="f01-rules">
					Referências: {explanation.rules.join(" · ")}.{" "}
					<Link to="/rules" hash="source">
						Consultar regras e decisões
					</Link>
					.
				</p>
			)}
		</aside>
	);
}
export { F01Detail };
