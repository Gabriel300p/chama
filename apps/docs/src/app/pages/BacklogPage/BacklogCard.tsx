import { cn } from "@chama/ui/utils";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import type { BacklogHighlights } from "../../../shared/content/backlog-highlights";
import { backlogHref } from "../../../shared/content/backlog-routes";
import { ConceptPreview } from "./ConceptPreview";

export function BacklogCard({
	highlight,
	onNavigate,
}: {
	highlight: (typeof BacklogHighlights)[number];
	onNavigate: (id: string) => void;
}) {
	const { id, featured, concept, label, title, promise } = highlight;
	return (
		<article
			id={`ideia-${id.toLowerCase()}`}
			data-backlog-id={id}
			className={cn(
				"group relative flex min-w-0 scroll-mt-24 flex-col rounded-3xl bg-card p-6 sm:p-7",
				featured &&
					"sm:col-span-2 md:grid md:grid-cols-2 md:items-center md:gap-6",
			)}
		>
			<div
				aria-hidden="true"
				data-concept={concept}
				className={cn(
					"mb-6 flex min-h-44 min-w-0 items-center justify-center transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-within:-translate-y-1 motion-reduce:translate-y-0 motion-reduce:rotate-0 motion-reduce:transform-none motion-reduce:transition-none",
					featured &&
						"md:order-2 md:mb-0 md:min-h-64 md:motion-safe:-rotate-2 md:motion-safe:group-hover:rotate-0 md:motion-safe:group-focus-within:rotate-0",
				)}
			>
				<ConceptPreview concept={concept} />
			</div>
			<div className="min-w-0">
				<p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
					{label}
				</p>
				<h2
					className={cn(
						"themed:font-brand-heading themed:font-display",
						cn(
							"mt-3 font-display text-2xl font-medium leading-tight tracking-tight",
							featured && "md:text-3xl",
						),
					)}
				>
					{title}
				</h2>
				<p
					id={`promise-${id}`}
					className="mt-3 text-sm leading-relaxed text-muted-foreground"
				>
					{promise}
				</p>
				<Link
					to={backlogHref(id)}
					data-backlog-open={id}
					aria-label={`Explorar ideia: ${title}`}
					aria-describedby={`promise-${id}`}
					onClick={() => onNavigate(id)}
					className="mt-4 inline-flex min-h-11 items-center gap-2 py-2 text-sm font-medium text-brand-link after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
				>
					Explorar ideia <ArrowUpRightIcon size={16} aria-hidden="true" />
				</Link>
			</div>
		</article>
	);
}
