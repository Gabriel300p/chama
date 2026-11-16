import body from "../../../../docs/architecture/admin-finalizacao.md?raw";
import source from "../../../../docs/architecture/admin-finalizacao.md?url&no-inline";
import verification from "../../../../docs/evidence/admin-finalization/verification.json?url&no-inline";
import { DocPage } from "../DocPage";
import { DocumentContent } from "../DocumentContent";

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

export function AdminEngineeringPage() {
	return (
		<DocPage
			category="Engenharia / Admin"
			title="Uma operação. Recortes confiáveis."
			description="O que o Admin resolve, decisões arquiteturais, riscos e refatoração com exemplos antes/depois. Cobertura do teste prático e evidências do fechamento."
			sections={[
				...sections,
				{
					id: "relatorios",
					title: "Consultar as evidências",
					content: (
						<>
							<p>
								<a href={verification} download>
									Baixar relatório de verificação do Admin
								</a>
							</p>
							<p>
								<a href={source} download>
									Baixar avaliação e exemplos antes/depois
								</a>
							</p>
						</>
					),
				},
			]}
		/>
	);
}
