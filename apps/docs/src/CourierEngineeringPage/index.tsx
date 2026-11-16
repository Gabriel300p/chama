import { Link } from "@tanstack/react-router";
import body from "../../../../docs/architecture/entregador-finalizacao.md?raw";
import { DocPage } from "../DocPage";
import { DocumentContent } from "../DocumentContent";
import { AuditEvidence } from "./AuditEvidence";

const sections = body
	.split(/^## /m)
	.slice(1)
	.map((part) => {
		const newline = part.indexOf("\n");
		const title = part.slice(0, newline);
		return {
			id: title
				.normalize("NFD")
				.replace(/[\u0300-\u036f]/g, "")
				.toLowerCase()
				.replace(/[^a-z0-9]+/g, "-")
				.replace(/-$/, ""),
			title,
			content: <DocumentContent markdown={part.slice(newline + 1)} />,
		};
	});
export function CourierEngineeringPage() {
	return (
		<DocPage
			category="Engenharia / Entregador"
			title="Uma conversa. Um estado confiável."
			description="O que o código resolve, como foi refatorado e o que medimos. Exemplos antes/depois, recuperação de conexão e limites claros da demonstração."
			sections={[
				{
					id: "situacao",
					title: "Implementado, verificado e ainda pendente",
					content: (
						<>
							<p>
								A demonstração mantém a interface escolhida e passa a tratar
								espera, conexão e dados anteriores de forma consistente. Testes
								de navegador e inspeção visual estão separados dos testes
								físicos obrigatórios em Android e iPhone.
							</p>
							<p>
								<a
									href="https://chama-entregador.vercel.app/"
									target="_blank"
									rel="noreferrer"
								>
									Abrir o Entregador publicado ↗
								</a>{" "}
								·{" "}
								<Link to="/design/evolution/entregador">
									Percorrer a evolução visual
								</Link>
							</p>
						</>
					),
				},
				...sections,
				{
					id: "evidencias",
					title: "Evidências para consultar",
					content: <AuditEvidence />,
				},
			]}
		/>
	);
}
