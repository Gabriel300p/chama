import { Link } from "@tanstack/react-router";
import {
	ComponentEntries,
	ComponentGroups,
} from "../../navigation/component-registry";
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
									<h3 className="themed:font-brand-heading themed:font-display">
										{group.title}
									</h3>
									<div
										className={
											'brand-chapter-grid grid grid-cols-2 max-650:grid-cols-1 my-6 mx-0 [&_>_a]:grid [&_>_a]:grid-cols-[1fr_auto] [&_>_a]:gap-[10px_20px] [&_>_a]:p-6 [&_>_a]:bg-(--card) [&_>_a]:text-(--foreground) [&_>_a]:no-underline [&_>_a]:rounded-lg [&_>_a:hover]:bg-(--secondary) [&_strong]:text-size-lg [&_strong]:font-[550] [&_strong]:font-[family-name:"Chama_Display",_sans-serif] [&_a_>_span:first-of-type]:text-size-sm [&_a_>_span:first-of-type]:text-(--muted-foreground) [&_a_>_span:first-of-type]:col-[1] [&_a_>_span:last-child]:col-[2] [&_a_>_span:last-child]:row-[1_/_3] [&_a_>_span:last-child]:text-(--chama-ui-link) gap-5'
										}
									>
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
