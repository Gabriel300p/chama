import { Link } from "@tanstack/react-router";
import { ArtifactRoutes, HistoricalArtifacts } from "../content/artifacts";

function ArtifactLinks({
	codes,
	select,
}: {
	codes: string[];
	select?: (id: string) => boolean;
}) {
	return (
		<nav
			className={
				"diagram-links flex flex-wrap gap-[8px_18px] my-4 mx-0 text-size-label [&_a]:text-(--docs-link) [&_a]:underline [&_a]:underline-offset-3"
			}
			aria-label="Artefatos relacionados"
		>
			{[...new Set(codes)].map((code) => {
				const base = code.split("./ArtifactLinks")[0];
				const route = ArtifactRoutes[base];
				if (route)
					return (
						<Link
							key={code}
							to={route.path}
							hash={`diagram-${code}`}
							onClick={(event) => {
								if (select?.(code)) event.preventDefault();
							}}
						>
							{code} · {route.label} →
						</Link>
					);
				if (base.startsWith("E"))
					return (
						<Link key={code} to="/product/traceability" hash={base}>
							{code} · Critério →
						</Link>
					);
				const historical = HistoricalArtifacts[base];
				if (historical)
					return (
						<a key={code} href={`https://www.notion.so/${historical}`}>
							{code} · Material de origem ↗
						</a>
					);
				return null;
			})}
		</nav>
	);
}
export { ArtifactLinks };
