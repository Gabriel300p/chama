import { ArrowUpRightIcon } from "@phosphor-icons/react";
import type { BacklogItem } from "../content/backlog-types";

export function BacklogEntry({
	item,
	onOpen,
}: {
	item: BacklogItem;
	onOpen: (id: string) => void;
}) {
	return (
		<li
			id={item.id.toLowerCase()}
			data-backlog-id={item.id}
			className="min-w-0 scroll-mt-24"
		>
			<button
				type="button"
				data-backlog-open={item.id}
				aria-haspopup="dialog"
				onClick={() => onOpen(item.id)}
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
			</button>
		</li>
	);
}
