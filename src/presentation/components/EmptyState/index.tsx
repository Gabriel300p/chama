import { Inbox } from "lucide-react";
import type { ReactNode } from "react";

interface EmptyStateProps {
	title: string;
	description: string;
	children?: ReactNode;
}

function EmptyState({ title, description, children }: EmptyStateProps) {
	return (
		<div className="empty-state">
			<span className="empty-icon">
				<Inbox size={27} strokeWidth={1.5} aria-hidden="true" />
			</span>
			<h3>{title}</h3>
			<p>{description}</p>
			{children}
		</div>
	);
}

export { EmptyState };
