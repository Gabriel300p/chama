import { Link } from "@tanstack/react-router";
import source from "../../../../../../docs/architecture/entregador-finalizacao.md?url&no-inline";
import { documentSections } from "../../../shared/components/DocumentContent/sections";
import body from "../../../shared/content/engineering/entregador.md?raw";
import { DocPage } from "../DocPage/DocPage";
import { AuditEvidence } from "./AuditEvidence";
import { CourierShowcase } from "./CourierShowcase";

const sections = documentSections(body);

export function CourierEngineeringPage() {
	return (
		<DocPage
			category="Engenharia / Entregador"
			title="Uma conversa. Um estado confiável."
			description="Do aviso ao retorno para a loja: uma conversa com contexto, confirmação própria e histórico por perto. Veja a experiência no celular e como ela foi aprimorada."
			sections={[
				{
					id: "demonstracao",
					title: "Conheça o Entregador atual",
					content: (
						<>
							<p>
								<a
									href="https://chama-entregador.vercel.app/"
									target="_blank"
									rel="noreferrer"
								>
									Abrir o Entregador publicado (nova aba) ↗
								</a>{" "}
								·{" "}
								<Link to="/design/evolution/entregador">
									Percorrer a evolução visual
								</Link>
							</p>
							<CourierShowcase />
						</>
					),
				},
				{
					id: "roteiro",
					title: "Um roteiro para experimentar",
					content: (
						<ol>
							<li>
								Abra um pedido pendente e confira a loja, a mensagem, o telefone
								e o tempo de espera.
							</li>
							<li>
								Use as setas do carrossel ou a lista para mudar de conversa.
							</li>
							<li>
								A ação Ligar abre o discador. Depois da conversa, use a
								confirmação do card para registrar o atendimento.
							</li>
							<li>
								Consulte uma conversa anterior e abra a opção de instalação para
								conhecer o acesso pelo celular.
							</li>
						</ol>
					),
				},
				...sections,
				{
					id: "evidencias",
					title: "Consultar as evidências",
					content: (
						<>
							<p>
								<a href={source} download="entregador-avaliacao.md">
									Avaliação completa e código antes/depois
								</a>
							</p>
							<AuditEvidence />
						</>
					),
				},
			]}
		/>
	);
}
