import { Link } from "@tanstack/react-router";
import type { ReadingContext } from "../../navigation/reading-context";
export function Breadcrumbs({
	current,
	detail,
	parent,
}: Pick<ReadingContext, "current" | "detail" | "parent">) {
	if (!current || current.path === "/") return null;
	return (
		<nav
			className={
				"docs-breadcrumbs max-w-275 mt-0 mx-auto mb-8 flex flex-wrap gap-2.5 text-size-xs text-(--muted-foreground) [&_a]:underline [&_a]:underline-offset-3 max-760:mb-6"
			}
			aria-label="Localização"
		>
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
