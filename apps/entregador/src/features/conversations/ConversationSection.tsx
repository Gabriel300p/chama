import { cn } from "@chama/ui/cn";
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
			className={cn(
				"conversation-section [&.history-section]:mt-4",
				kind === "history"
					? "py-0 px-5.5 bg-(--bg) relative z-2 [&_summary]:px-0 [&_summary]:pb-3 [&_summary]:cursor-pointer [&_summary]:text-size-lg [&_summary]:font-[family-name:Bricolage,_sans-serif] [&_summary_span]:text-size-caption [&_summary_span]:text-(--muted) [&_summary_span]:ml-2 [&_ul]:list-none [&_ul]:p-0 [&_ul]:m-0 [&_.row-tail]:text-size-2xs [&_.row-tail]:text-(--muted) [&_summary]:list-none [&_summary]:pt-12 history-section"
					: "pending-section",
			)}
			aria-labelledby={titleId}
		>
			<div
				className={
					"queue-heading flex items-center justify-between gap-3 pt-4 px-0 pb-3 relative bg-transparent z-3 [&_h2]:font-[family-name:var(--font-display)] [&_h2]:text-size-xl [&_h2]:font-[650] [&_h2]:text-(--text) [&_h2]:leading-[1.4] [&_h2]:tracking-[-0.4px] max-374:[&_h2]:text-size-lg"
				}
			>
				<div>
					<div className={"queue-title-line flex items-center gap-2"}>
						<h2
							className="themed:font-brand-heading themed:font-display"
							id={titleId}
						>
							{title}
						</h2>
						<span
							className={
								"conversation-count inline-grid place-items-center min-w-5.5 h-5.5 py-0 px-1.5 rounded-lg bg-[#ffffff08] text-[#ccc7c1] text-size-caption leading-none tabular-nums"
							}
							id={`${kind}-count`}
						>
							{count}
						</span>
					</div>
					<p
						className={
							"queue-caption text-size-xs leading-[1.6] text-(--muted) mt-1.25"
						}
					>
						{caption}
					</p>
				</div>
				<button
					type="button"
					className={
						'list-toggle flex items-center justify-center gap-1.5 shrink-0 min-w-11 h-11 border-0 rounded-xl p-0 bg-transparent text-[#d0cbc5] text-size-caption font-medium [&_svg]:w-4.5 [&_svg]:h-4.5 [&_svg]:transition-[transform] [&_svg]:duration-320 [&_svg]:ease-[cubic-bezier(0.22,_1,_0.36,_1)] [&[aria-expanded="true"]_svg]:transform-[rotate(180deg)] motion-reduce:[&_svg]:duration-80'
					}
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
				className={
					'pending-accordion grid grid-rows-[0fr] opacity-0 [&[data-open="true"]]:grid-rows-[1fr] [&[data-open="true"]]:opacity-100 motion-reduce:duration-80'
				}
				data-open={open}
				aria-hidden={!open}
				inert={!open}
			>
				<div className={"pending-accordion-content min-h-0 overflow-hidden"}>
					{children}
				</div>
			</div>
		</section>
	);
}
