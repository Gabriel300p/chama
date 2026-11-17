import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SOURCE } from "../../shared/content/source";
import { DocPage } from "./DocPage/DocPage";

function ComponentDocPage({
	name,
	description,
	usage,
	demo,
	variants,
	accessibility,
	properties,
	related,
}: {
	name: string;
	description: string;
	usage: string;
	demo: ReactNode;
	variants: string[];
	accessibility: string[];
	properties: [string, string, string][];
	related: ReactNode;
}) {
	const extraSources: Record<string, string> = {
		Toast: "composites/Toast/index.ts",
		TextFilter: "composites/Filters/TextFilter.tsx",
		SelectFilter: "composites/Filters/SelectFilter.tsx",
		FilterToolbar: "composites/Filters/FilterToolbar.tsx",
	};
	const implementation =
		extraSources[name] ??
		(["Input", "Button", "Modal"].includes(name)
			? `primitives/${name}/index.tsx`
			: ["Select", "Textarea"].includes(name)
				? `primitives/${name}.tsx`
				: name === "Field"
					? "forms/Field.tsx"
					: `composites/${name}/index.tsx`);
	return (
		<DocPage
			category="Componentes / @chama/ui"
			title={name}
			description={description}
			sections={[
				{ id: "uso", title: "Quando usar", content: <p>{usage}</p> },
				{ id: "demo", title: "Demonstração interativa", content: demo },
				{
					id: "variantes",
					title: "Variantes e estados existentes",
					content: (
						<ul>
							{variants.map((line) => (
								<li key={line}>{line}</li>
							))}
						</ul>
					),
				},
				{
					id: "acessibilidade",
					title: "Acessibilidade e composição",
					content: (
						<ul>
							{accessibility.map((line) => (
								<li key={line}>{line}</li>
							))}
						</ul>
					),
				},
				{
					id: "api",
					title: "Propriedades e implementação",
					content: (
						<>
							<section
								className={
									"diagram-table focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-(--docs-focus) focus-visible:outline-offset-3 overflow-auto max-w-full [&_table]:w-full [&_table]:min-w-162.5 [&_table]:border-collapse [&_table]:text-size-sm [&_:is(th,_td)]:p-3.5 [&_:is(th,_td)]:border [&_:is(th,_td)]:border-solid [&_:is(th,_td)]:border-(--border) [&_:is(th,_td)]:align-top [&_:is(th,_td)]:text-left [&_th]:bg-(--secondary) rounded-lg"
								}
								aria-label={`Propriedades de ${name}`}
								// biome-ignore lint/a11y/noNoninteractiveTabindex: horizontally scrollable property table needs keyboard access.
								tabIndex={0}
							>
								<table>
									<thead>
										<tr>
											<th>Propriedade</th>
											<th>Padrão</th>
											<th>Comportamento</th>
										</tr>
									</thead>
									<tbody>
										{properties.map(([property, defaultValue, detail]) => (
											<tr key={property}>
												<th scope="row">
													<code>{property}</code>
												</th>
												<td>{defaultValue}</td>
												<td>{detail}</td>
											</tr>
										))}
									</tbody>
								</table>
							</section>
							<p>
								<a href={`${SOURCE}packages/ui/src/${implementation}`}>
									Consultar implementação real de {name} ↗
								</a>
							</p>
							<p>
								As demonstrações importam o componente de <code>@chama/ui</code>
								. Superfícies, texto, bordas e foco usam os{" "}
								<Link to="/foundations">tokens do tema opcional</Link>. A
								Central ativa a nova base; os apps preservam suas revisões
								atuais.
							</p>
						</>
					),
				},
				{ id: "relacoes", title: "Relações com o produto", content: related },
			]}
		/>
	);
}
export { ComponentDocPage };
