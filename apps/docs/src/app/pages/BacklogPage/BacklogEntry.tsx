import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { backlogHref } from "../../../shared/content/backlog-routes";
import type { BacklogItem } from "../../../shared/content/backlog-types";

export function BacklogEntry({
	item,
	onNavigate,
}: {
	item: BacklogItem;
	onNavigate: (id: string) => void;
}) {
	return (
		<li
			id={`ideia-${item.id.toLowerCase()}`}
			data-backlog-id={item.id}
			className="min-w-0 scroll-mt-24"
		>
			<Link
				to={backlogHref(item.id)}
				data-backlog-open={item.id}
				onClick={() => onNavigate(item.id)}
				className="group flex min-h-14 w-full items-center justify-between gap-4 rounded-xl px-3 py-4 text-left transition-colors duration-200 hover:bg-secondary focus-visible:bg-secondary motion-reduce:transition-none"
			>
				<span className="min-w-0">
					<span className="block text-sm font-medium text-foreground">
						{item.title}
					</span>
					<span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
						{item.status}
					</span>
				</span>
				<ArrowUpRightIcon
					className="shrink-0 text-brand-link"
					size={18}
					aria-hidden="true"
				/>
			</Link>
		</li>
	);
}
