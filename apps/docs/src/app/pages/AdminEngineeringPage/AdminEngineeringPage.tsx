import source from "../../../../../../docs/architecture/admin-finalizacao.md?url&no-inline";
import verification from "../../../../../../docs/evidence/admin-finalization/verification.json?url&no-inline";
import { documentSections } from "../../../shared/components/DocumentContent/sections";
import body from "../../../shared/content/engineering/admin.md?raw";
import { DocPage } from "../DocPage/DocPage";
import { AdminShowcase } from "./AdminShowcase";

const sections = documentSections(body);

export function AdminEngineeringPage() {
	return (
		<DocPage
			category="Engenharia / Admin"
			title="Uma operação. Recortes confiáveis."
			description="Como acompanhar os pedidos, encontrar pendências e consultar cada contato. Conheça a experiência e as mudanças que deixaram os dados e as configurações mais consistentes."
			sections={[
				{
					id: "demonstracao",
					title: "Conheça o Admin atual",
					content: (
						<>
							<p>
								<a
									href="https://chama-admin.vercel.app/"
									target="_blank"
									rel="noreferrer"
								>
									Abrir o Admin publicado (nova aba) ↗
								</a>
							</p>
							<AdminShowcase />
						</>
					),
				},
				{
					id: "roteiro",
					title: "Um roteiro para experimentar",
					content: (
						<ol>
							<li>
								Na Visão geral, escolha um período e compare os indicadores com
								as pendências da faixa Agora.
							</li>
							<li>
								Abra uma pendência e confira a mensagem, os participantes e o
								histórico do contato.
							</li>
							<li>
								Em Contatos, combine filtros, consulte um pedido e exporte o
								resultado em CSV.
							</li>
							<li>
								Percorra Lojas, Entregadores e Configurações para conhecer os
								vínculos e os ajustes da operação. Salvar uma mudança afeta a
								demonstração compartilhada.
							</li>
						</ol>
					),
				},
				...sections,
				{
					id: "relatorios",
					title: "Consultar as evidências",
					content: (
						<>
							<p>
								Para aprofundar: os testes da revisão e a avaliação completa,
								com os exemplos de código.
							</p>
							<ul>
								<li>
									<a href={verification} download="admin-verificacoes.json">
										Testes e cenários conferidos
									</a>
								</li>
								<li>
									<a href={source} download="admin-avaliacao.md">
										Avaliação completa e código antes/depois
									</a>
								</li>
							</ul>
						</>
					),
				},
			]}
		/>
	);
}
