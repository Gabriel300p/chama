import rules from "../../../../../regras.md?raw";
import { DocPage } from "./DocPage/DocPage";

function RulesPage() {
	return (
		<DocPage
			category="Referências"
			title="Regras e decisões"
			description="Hipóteses, escolhas e mudanças registradas durante a construção. O conteúdo é importado de regras.md durante o build."
			sections={[
				{
					id: "leitura",
					title: "Como ler",
					content: (
						<>
							<p>
								As decisões P01–P04 estão acompanhadas de seus fundamentos. A
								evolução registra as revisões adotadas; as hipóteses
								operacionais pendentes de validação aparecem em seção própria.
							</p>
							<p>
								<a
									href={`data:text/markdown;charset=utf-8,${encodeURIComponent(rules)}`}
									download="regras.md"
								>
									Baixar regras.md
								</a>{" "}
								·{" "}
								<a href="https://github.com/WeLearn-Academy/Gabriel300p-engenheiro-de-produto/blob/main/regras.md">
									Abrir no repositório ↗
								</a>
							</p>
						</>
					),
				},
				{
					id: "source",
					title: "Documento integral",
					content: (
						<section
							className={"docs-rules-scroll max-h-[70vh] overflow-auto"}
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
