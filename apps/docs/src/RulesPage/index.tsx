import rules from "../../../../regras.md?raw";
import { DocPage } from "../DocPage";
import { SOURCE } from "../navigation";

function RulesPage() {
	return (
		<DocPage
			category="Referências"
			title="Regras e decisões"
			description="Fonte canônica versionada com o produto. O conteúdo abaixo é importado diretamente de regras.md durante o build."
			sections={[
				{
					id: "leitura",
					title: "Como ler",
					content: (
						<>
							<p>
								O documento reúne as regras e decisões vigentes da entrega,
								incluindo os limites da demonstração e as diferenças entre a
								execução local e a publicação. Propostas e escolhas substituídas
								ficam no{" "}
								<a href={`${SOURCE}docs/product/historico-decisoes.md`}>
									histórico de decisões
								</a>
								.
							</p>
							<p>
								<a
									href={`data:text/markdown;charset=utf-8,${encodeURIComponent(rules)}`}
									download="regras.md"
								>
									Baixar regras.md
								</a>{" "}
								· <a href={`${SOURCE}regras.md`}>Abrir no repositório ↗</a>
							</p>
						</>
					),
				},
				{
					id: "source",
					title: "Documento integral",
					content: (
						<section
							className="docs-rules-scroll"
							aria-label="Regras canônicas completas"
							// biome-ignore lint/a11y/noNoninteractiveTabindex: A scrollable source document needs keyboard access.
							tabIndex={0}
						>
							<pre className="docs-rules" data-testid="canonical-rules">
								{rules}
							</pre>
						</section>
					),
				},
			]}
		/>
	);
}
export { RulesPage };
