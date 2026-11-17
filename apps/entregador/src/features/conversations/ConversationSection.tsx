import { CaretDownIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";

export function ConversationSection({
	kind,
	title,
	caption,
	count,
	open,
	onToggle,
	children,
}: {
	kind: "pending" | "history";
	title: string;
	caption: string;
	count: number;
	open: boolean;
	onToggle: () => void;
	children: ReactNode;
}) {
	const titleId = kind === "pending" ? "queue-title" : "history-title";
	const panelId = `${kind}-conversations`;
	return (
		<section
			className={`conversation-section ${kind}-section`}
			aria-labelledby={titleId}
		>
			<div className="queue-heading">
				<div>
					<div className="queue-title-line">
						<h2 id={titleId}>{title}</h2>
						<span className="conversation-count" id={`${kind}-count`}>
							{count}
						</span>
					</div>
					<p className="queue-caption">{caption}</p>
				</div>
				<button
					type="button"
					className="list-toggle"
					aria-expanded={open}
					aria-controls={panelId}
					aria-label={`${open ? "Recolher" : "Expandir"} ${title.toLowerCase()}`}
					onClick={onToggle}
				>
					<CaretDownIcon weight="bold" aria-hidden="true" />
				</button>
			</div>
			<div
				id={panelId}
				className="pending-accordion"
				data-open={open}
				aria-hidden={!open}
				inert={!open}
			>
				<div className="pending-accordion-content">{children}</div>
			</div>
		</section>
	);
}
