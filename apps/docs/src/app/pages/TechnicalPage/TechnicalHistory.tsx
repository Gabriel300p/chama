import { ExpandedExplanations } from "../../../content/diagram-explanations";
import { sheetsFor } from "../../../content/diagrams";
import { Resources } from "../../../content/resources";
import { DiagramExplorer } from "../../../DiagramExplorer/DiagramExplorer";

function TechnicalHistory() {
	return (
		<div>
			<p className="docs-note">
				Marco 02 v0.5 · proposta histórica. Os diagramas A01–A03 e seus
				downloads preservam a semântica de origem; não descrevem integralmente a
				topologia pública atual.
			</p>
			<DiagramExplorer
				id="Arquitetura histórica"
				title="Arquitetura de origem · histórico"
				sheets={sheetsFor("A01", "A02", "A03")}
				explanations={ExpandedExplanations}
			/>
			<p>
				<a href={Resources.A.pdf} download>
					PDF de origem · histórico
				</a>{" "}
				·{" "}
				<a href={Resources.A.zip} download>
					Originais editáveis · histórico
				</a>
			</p>
		</div>
	);
}
export { TechnicalHistory };
