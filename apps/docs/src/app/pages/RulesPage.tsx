import rules from "../../../../../docs/product/rules.md?raw";
import { SOURCE } from "../../shared/content/source";
import { DocPage } from "./DocPage/DocPage";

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
								O documento mantém propostas iniciais, decisões adotadas e
								revisões posteriores. Leia as seções de evolução antes de
								interpretar uma decisão histórica como estado atual do código.
							</p>
							<p>
								<a
									href={`data:text/markdown;charset=utf-8,${encodeURIComponent(rules)}`}
									download="regras.md"
								>
									Baixar regras.md
								</a>{" "}
								·{" "}
								<a href={`${SOURCE}docs/product/rules.md`}>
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
