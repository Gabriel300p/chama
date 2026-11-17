import { Link } from "@tanstack/react-router";
import matrix from "../../../../../docs/entrega-chama/marco-02/matrizes.md?raw";
import matrixDownload from "../../../../../docs/entrega-chama/marco-02/matrizes.md?url";
import { ArtifactLinks } from "../../shared/components/ArtifactLinks";
import { InlineContent } from "../../shared/components/InlineContent";
import { DocPage } from "./DocPage/DocPage";

const CriterionRules: Record<string, string[]> = {
	E01: ["RN09", "D01–D03"],
	E02: ["RN01", "RN02"],
	E03: ["RN03", "RN04", "P04"],
	E04: ["RN07"],
	E05: ["RN05", "RN06"],
	E06: ["P01", "D04", "D25"],
	E07: ["RN01", "D05–D08"],
	E08: ["D25", "D29"],
	E09: ["D29"],
	E10: ["D05–D08"],
	E11: ["D31"],
	E12: ["RN03", "P03"],
	E13: ["D05–D08"],
	E14: ["RN09", "D01–D03"],
	E15: ["D22"],
	E16: ["RN06", "D26"],
};
const Criteria = matrix
	.split("\n")
	.filter((line) => /^\| E\d{2} \|/.test(line))
	.map((line) =>
		line
			.split("|")
			.slice(1, -1)
			.map((cell) => cell.trim()),
	);
function TraceabilityPage() {
	return (
		<DocPage
			wide
			category="Produto / Rastreabilidade"
			title="Critérios, regras e verificações"
			description="O que cada compromisso exige, onde o comportamento está especificado e como conferir no produto."
			sections={[
				{
					id: "fechamento-admin",
					title: "Conferência atual do teste prático",
					content: (
						<>
							<p>
								CA01–CA11 relacionam o briefing ao fluxo executável. A revisão
								atual distingue requisitos atendidos, evidências automatizadas e
								pendências externas. A matriz histórica abaixo continua
								preservada; não é o relatório desta versão.
							</p>
							<p>
								<Link to="/engineering/admin">
									Consultar o fechamento do Admin →
								</Link>
							</p>
						</>
					),
				},
				{
					id: "criterios",
					title: "Cobertura E01–E16",
					content: (
						<>
							<p>
								A matriz mantém os compromissos e roteiros do Marco 02. Os
								vínculos a regras foram acrescentados para facilitar a leitura;{" "}
								<Link to="/rules" hash="source">
									regras.md
								</Link>{" "}
								permanece a autoridade para as decisões. Verificação prevista
								não equivale a comportamento demonstrado.
							</p>
							<section
								className={
									"diagram-table focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-(--docs-focus) focus-visible:outline-offset-3 overflow-auto max-w-full [&_table]:w-full [&_table]:min-w-162.5 [&_table]:border-collapse [&_table]:text-size-sm [&_:is(th,_td)]:p-3.5 [&_:is(th,_td)]:border [&_:is(th,_td)]:border-solid [&_:is(th,_td)]:border-(--border) [&_:is(th,_td)]:align-top [&_:is(th,_td)]:text-left [&_th]:bg-(--secondary) rounded-lg"
								}
								aria-label="Matriz de critérios e rastreabilidade"
								// biome-ignore lint/a11y/noNoninteractiveTabindex: horizontally scrollable matrix needs keyboard access.
								tabIndex={0}
							>
								<table data-testid="traceability">
									<thead>
										<tr>
											<th>Critério</th>
											<th>Compromisso</th>
											<th>Regras e decisões</th>
											<th>Artefatos</th>
											<th>Verificação prevista</th>
										</tr>
									</thead>
									<tbody>
										{Criteria.map(
											([id, commitment, artifacts, verification]) => (
												<tr key={id} id={id}>
													<th scope="row">{id}</th>
													<td>{commitment}</td>
													<td>
														<Link to="/rules" hash="source">
															{CriterionRules[id]?.join(" · ")}
														</Link>
													</td>
													<td>
														<InlineContent text={artifacts} />
													</td>
													<td>{verification}</td>
												</tr>
											),
										)}
									</tbody>
								</table>
							</section>
						</>
					),
				},
				{
					id: "evidencias",
					title: "Evidências e limites atuais",
					content: (
						<>
							<p>
								A <Link to="/product/delivery">versão atual</Link> reúne as
								verificações existentes e seus limites. Testes do mock local ou
								da documentação, isoladamente, não demonstram o mesmo registro
								atravessando os três apps.
							</p>
							<ArtifactLinks
								codes={["A02", "A03", "S03", "F01", "F02", "F04"]}
							/>
							<p>
								Associar novas evidências a cada critério conforme o
								comportamento correspondente for implementado e executado no
								produto. As jornadas continuam hipóteses de serviço, sem
								resultados de pesquisa observada atribuídos.
							</p>
							<a href={matrixDownload} download>
								Baixar matriz histórica · v0.5
							</a>
						</>
					),
				},
			]}
		/>
	);
}
export { TraceabilityPage };
