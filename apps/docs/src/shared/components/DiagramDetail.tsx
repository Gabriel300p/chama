import { Button } from "@chama/ui/button";
import { Link } from "@tanstack/react-router";
import type { DiagramModel } from "../content/diagram-model";
import type {
	DiagramExplanation,
	DiagramSheet,
} from "../content/diagram-types";
import { ArtifactLinks } from "./ArtifactLinks";

function DiagramDetail({
	sheet,
	model,
	selected,
	navigate,
	panelId,
	explanations = {},
}: {
	sheet: DiagramSheet;
	model: DiagramModel;
	selected: string;
	navigate: (sheet: string, node: string) => void;
	panelId: string;
	explanations?: Record<string, DiagramExplanation>;
}) {
	const node = model.nodesById.get(selected) ?? sheet.nodes[0];
	const explanation =
		explanations[`${sheet.id}/${node.id}`] ?? explanations[node.id];
	const outgoing = model.outgoingBySource.get(node.id) ?? [];
	return (
		<aside
			className={
				"f01-detail p-5 border-l [border-left-style:solid] border-l-(--border) bg-(--card) text-size-sm wrap-anywhere [&_h3]:text-size-lg [&_h3]:font-semibold [&_h3]:leading-[1.4] [&_h3]:mt-0 [&_h3]:mx-0 [&_h3]:mb-3 [&_h4]:text-size-label [&_h4]:font-semibold [&_h4]:mt-5 [&_h4]:mx-0 [&_h4]:mb-2 [&_>_p]:mt-0 [&_>_p]:mx-0 [&_>_p]:mb-3 [&_>_button]:whitespace-normal [&_>_button]:h-auto [&_>_button]:min-h-10 [&_>_button]:text-left [&_>_button]:leading-normal [&_>_button]:w-full [&_>_button]:my-3 [&_>_button]:mx-0 [&_.f01-branches]:list-none [&_.f01-branches]:p-0 [&_.f01-branches]:m-0 [&_a]:text-(--docs-link) [&_a]:underline max-1199:border-l-0 max-1199:border-t max-1199:[border-left-style:solid] max-1199:[border-top-style:solid] max-1199:border-t-(--border)"
			}
			id={panelId}
			aria-label="Detalhe do nó selecionado"
			aria-live="polite"
		>
			<p
				className={
					"f01-detail-context text-size-xs text-(--muted-foreground) mb-2"
				}
			>
				{sheet.id}
				{model.lanesById.has(node.lane)
					? ` · ${model.lanesById.get(node.lane)?.label}`
					: ""}
			</p>
			<h3 className="themed:font-brand-heading themed:font-display">
				{node.label.replaceAll("\n", " ")}
			</h3>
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
					<ul
						className={
							"f01-branches [&_li]:mb-2 [&_button]:text-size-label [&_button]:text-left [&_button]:cursor-pointer [&_button]:text-(--docs-link) [&_button]:py-2 [&_button]:px-0 [&_button]:underline [&_button]:underline-offset-3"
						}
					>
						{outgoing.map((edge) => (
							<li key={edge.id}>
								<button
									type="button"
									onClick={() => navigate(sheet.id, edge.target)}
								>
									{edge.label && <strong>{edge.label} → </strong>}
									{model.nodesById
										.get(edge.target)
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
				<p
					className={
						"f01-rules text-size-xs pt-3.5 border-t [border-top-style:solid] border-t-(--border)"
					}
				>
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
