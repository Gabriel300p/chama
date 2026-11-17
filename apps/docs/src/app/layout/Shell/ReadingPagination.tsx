import { Link } from "@tanstack/react-router";
import type { ReadingContext } from "../../navigation/reading-context";
export function ReadingPagination({
	current,
	before,
	after,
}: Pick<ReadingContext, "current" | "before" | "after">) {
	if (!current) return null;
	return (
		<nav
			className={
				"docs-pagination max-w-275 mt-10 mx-auto mb-0 grid grid-cols-[1fr_1fr] gap-6 [&_a]:grid [&_a]:gap-2 [&_a]:min-h-20 [&_a]:pt-5 [&_a]:border-t [&_a]:[border-top-style:solid] [&_a]:border-t-(--border) [&_a:last-child]:text-right [&_span]:text-size-xs [&_span]:text-(--muted-foreground) [&_strong]:text-size-sm [&_a:hover_strong]:underline [&_a:hover_strong]:underline-offset-4 max-760:gap-5"
			}
			aria-label="Continuar leitura"
		>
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
