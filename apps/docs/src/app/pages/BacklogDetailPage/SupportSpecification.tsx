import support from "../../../../../../docs/entrega-chama/marco-02/conteudo/f03.md?raw";
import { ArtifactLinks } from "../../../shared/components/ArtifactLinks";
import { DiagramExplorer } from "../../../shared/components/DiagramExplorer/DiagramExplorer";
import { DocumentContent } from "../../../shared/components/DocumentContent/DocumentContent";
import { SourceNote } from "../../../shared/components/SourceNote";
import { ExpandedExplanations } from "../../../shared/content/diagram-explanations";
import { sheetsFor } from "../../../shared/content/diagrams";
import { Resources } from "../../../shared/content/resources";

export function SupportSpecification() {
	return (
		<section
			id="apoio-ciencia"
			aria-labelledby="support-specification-title"
			className="my-10 scroll-mt-24 space-y-6"
		>
			<h2
				id="support-specification-title"
				className="font-display text-2xl font-medium"
			>
				Apoio e ciência · em backlog
			</h2>
			<p className="text-sm leading-relaxed text-muted-foreground">
				Especificação histórica do Marco 02 para um pedido de apoio e uma
				ciência por contato. A integração aos apps ainda está pendente em B04;
				orientação do operador amplia esse recorte. O material abaixo preserva a
				proposta de origem e não altera o registro de retorno e contestação já
				publicado em B11.
			</p>
			<div id="diagram-F03" className="scroll-mt-24">
				<DiagramExplorer
					id="F03"
					title="Apoio e ciência"
					sheets={sheetsFor("F03")}
					explanations={ExpandedExplanations}
				/>
			</div>
			<DocumentContent markdown={support} />
			<ArtifactLinks codes={["F02.2", "F04.2", "S01"]} />
			<p className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
				<a href={Resources.F02.pdf} download>
					Baixar PDF de origem
				</a>
				<a href={Resources.F02.zip} download>
					Baixar pacote com originais editáveis
				</a>
			</p>
			<SourceNote
				id="419e735a39f68107afbcf77f8e064ddc"
				label="Apoio e ciência"
				revision="Marco 02 v0.5 · especificação em backlog"
			/>
		</section>
	);
}
