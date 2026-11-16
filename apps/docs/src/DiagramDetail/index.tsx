import { Button } from "@chama/ui";
import { Link } from "@tanstack/react-router";
import { ArtifactLinks } from "../ArtifactLinks";
import type {
	DiagramExplanation,
	DiagramSheet,
} from "../content/diagram-types";

function DiagramDetail({
	sheet,
	selected,
	navigate,
	panelId,
	explanations = {},
}: {
	sheet: DiagramSheet;
	selected: string;
	navigate: (sheet: string, node: string) => void;
	panelId: string;
	explanations?: Record<string, DiagramExplanation>;
}) {
	const node =
		sheet.nodes.find((item) => item.id === selected) ?? sheet.nodes[0];
	const explanation =
		explanations[`${sheet.id}/${node.id}`] ?? explanations[node.id];
	const outgoing = sheet.edges.filter(
		(edge) =>
			edge.source === node.id &&
			edge.endArrow !== false &&
			sheet.nodes.some(
				(target) => target.id === edge.target && Boolean(target.label),
			),
	);
	return (
		<aside
			className="f01-detail"
			id={panelId}
			aria-label="Detalhe do nó selecionado"
			aria-live="polite"
		>
			<p className="f01-detail-context">
				{sheet.id}
				{sheet.lanes.some((lane) => lane.id === node.lane)
					? ` · ${sheet.lanes.find((lane) => lane.id === node.lane)?.label}`
					: ""}
			</p>
			<h3>{node.label.replaceAll("\n", " ")}</h3>
			{explanation?.detail && <p>{explanation.detail}</p>}
			{!explanation?.detail && <p>{sheet.description}</p>}
			<ArtifactLinks
				codes={
					node.label.match(/\b(?:F0[0-8](?:\.[12])?|[AS]0[1-3]|B01|V00)\b/g) ??
					[]
				}
				select={(id) => {
					if (id !== sheet.id) return false;
					navigate(
						sheet.id,
						sheet.nodes.find((item) => item.interactive !== false)?.id ??
							sheet.nodes[0].id,
					);
					return true;
				}}
			/>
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
export { DiagramDetail };
