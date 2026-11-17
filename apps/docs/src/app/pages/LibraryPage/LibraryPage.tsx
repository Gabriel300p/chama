import { Link, useLocation } from "@tanstack/react-router";
import { Suspense } from "react";
import { NotFound } from "../../../shared/components/NotFound";
import { ComponentsByPath } from "../../navigation/component-registry";
import { ComponentDocPage } from "../ComponentDocPage";
import { LibraryEntries } from "./catalog";
import { DemoComponents } from "./demo-registry";
export function LibraryPage() {
	const path = useLocation({ select: (location) => location.pathname });
	const summary = ComponentsByPath.get(path);
	const entry = LibraryEntries[path];
	const Demo = summary ? DemoComponents.get(summary.id) : undefined;
	if (!summary || !entry || !Demo) return <NotFound />;
	return (
		<ComponentDocPage
			{...entry}
			name={summary.name}
			description={summary.description}
			demo={
				<>
					<Suspense fallback={<output>Carregando exemplo…</output>}>
						<div data-component-demo={summary.id}>
							<Demo />
						</div>
					</Suspense>
					<pre>
						<code>{entry.code}</code>
					</pre>
				</>
			}
			related={
				<p>
					<Link to="/components">Catálogo completo</Link>
					{" · "}
					<Link to="/foundations">Fundamentos e adoção do tema</Link>
					{" · "}
					<Link to="/product/journey">Jornada do contato</Link>
				</p>
			}
		/>
	);
}
