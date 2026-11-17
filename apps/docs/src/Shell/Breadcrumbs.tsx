import { Link } from "@tanstack/react-router";
import type { ReadingContext } from "../reading-context";
export function Breadcrumbs({
	current,
	detail,
	parent,
}: Pick<ReadingContext, "current" | "detail" | "parent">) {
	if (!current || current.path === "/") return null;
	return (
		<nav className="docs-breadcrumbs" aria-label="Localização">
			<Link to="/">Chama</Link>
			<span aria-hidden="true">/</span>
			<span>{current.group}</span>
			<span aria-hidden="true">/</span>
			{current.section && (
				<>
					<span>{current.section}</span>
					<span aria-hidden="true">/</span>
				</>
			)}
			{detail && (
				<>
					<Link to={parent.path}>{parent.label}</Link>
					<span aria-hidden="true">/</span>
				</>
			)}
			<span aria-current="page">{current.label}</span>
		</nav>
	);
}
