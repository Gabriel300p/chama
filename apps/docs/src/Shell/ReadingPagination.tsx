import { Link } from "@tanstack/react-router";
import type { ReadingContext } from "../reading-context";
export function ReadingPagination({
	current,
	before,
	after,
}: Pick<ReadingContext, "current" | "before" | "after">) {
	if (!current) return null;
	return (
		<nav className="docs-pagination" aria-label="Continuar leitura">
			{before ? (
				<Link
					className="transition-colors duration-160 ease-action motion-reduce:transition-none"
					to={before.path}
				>
					<span>← Anterior</span>
					<strong>{before.label}</strong>
				</Link>
			) : (
				<span />
			)}
			{after && (
				<Link
					className="transition-colors duration-160 ease-action motion-reduce:transition-none"
					to={after.path}
				>
					<span>Próximo →</span>
					<strong>{after.label}</strong>
				</Link>
			)}
		</nav>
	);
}
