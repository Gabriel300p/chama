import { Link } from "@tanstack/react-router";
import { ComponentEntries, ComponentGroups } from "../../../component-registry";
import { DocPage } from "../DocPage/DocPage";

const groups = ComponentGroups.map((group) => ({
	...group,
	entries: ComponentEntries.filter((entry) => entry.groupId === group.id),
}));
export function ComponentCatalog() {
	return (
		<DocPage
			category="Componentes / Biblioteca"
			title="Componentes para construir."
			description={`${ComponentEntries.length} componentes e composições reais, organizados por tarefa. Explore exemplos interativos, estados, acessibilidade e propriedades nos dois temas.`}
			sections={[
				{
					id: "catalogo",
					title: "Catálogo completo",
					content: (
						<div className="library-groups">
							{groups.map((group) => (
								<section key={group.id}>
									<h3>{group.title}</h3>
									<div className="brand-chapter-grid">
										{group.entries.map((entry) => (
											<Link key={entry.id} to={entry.path}>
												<strong>{entry.name}</strong>
												<span>{entry.description}</span>
												<span aria-hidden="true">↗</span>
											</Link>
										))}
									</div>
								</section>
							))}
						</div>
					),
				},
				{
					id: "adotar",
					title: "Reutilizar com a marca",
					content: (
						<p>
							Importe o tema opcional e ative no documento ou no contêiner que
							recebe a interface. Consulte{" "}
							<Link to="/foundations">fundamentos e tokens</Link> para limites,
							foco, contraste e adoção gradual.
						</p>
					),
				},
			]}
		/>
	);
}
