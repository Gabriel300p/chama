import { type Contact, eventLabel } from "@chama/domain";
import { cn } from "@chama/ui";
import {
	BellRingingIcon,
	CaretDownIcon,
	CheckCircleIcon,
	PaperPlaneTiltIcon,
} from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { formatRequestedAt } from "../../model/history";
import { ReviewParticipants } from "../ReviewParticipants";

const icons = {
	created: PaperPlaneTiltIcon,
	notified: BellRingingIcon,
	confirmed: CheckCircleIcon,
	return_recorded: PaperPlaneTiltIcon,
	reopened: BellRingingIcon,
	courier_confirmed: CheckCircleIcon,
	store_finalized: CheckCircleIcon,
	store_dismissed: PaperPlaneTiltIcon,
	auto_closed: BellRingingIcon,
};

function RequestActivity({
	contact,
	events = contact.events,
	title = "Atividade do contato",
	showLatest = true,
	children,
}: {
	contact: Contact;
	events?: Contact["events"];
	title?: string;
	showLatest?: boolean;
	children?: ReactNode;
}) {
	const latest = showLatest ? events.at(-1) : undefined;

	return (
		<details
			open={contact.status === "closed"}
			className="group @container rounded-2xl bg-secondary/35"
		>
			<summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 rounded-2xl px-4 py-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
				<span className="mr-auto font-semibold">{title}</span>
				{latest && (
					<span
						className="hidden text-right text-xs text-muted-foreground group-open:invisible @md:block"
						aria-hidden="true"
					>
						{eventLabel(latest)}
					</span>
				)}
				<CaretDownIcon
					size={16}
					aria-hidden="true"
					className="shrink-0 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none"
				/>
			</summary>
			<div className="grid gap-4 px-4 pb-4">
				<ReviewParticipants pair={contact} />
				{children}
				{events.length > 0 && (
					<ol className="grid gap-4">
						{events.map((event) => {
							const Icon = icons[event.kind];
							return (
								<li
									key={event.id}
									className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1 @md:grid-cols-[auto_minmax(0,1fr)_auto]"
								>
									<span
										className={cn(
											"grid size-8 place-items-center rounded-full",
											event.kind === "confirmed"
												? "bg-success/10 text-success"
												: "bg-secondary text-muted-foreground",
										)}
									>
										<Icon size={16} aria-hidden="true" />
									</span>
									<div className="min-w-0 text-sm">
										<p className="font-medium">{eventLabel(event)}</p>
										<p className="mt-1 wrap-anywhere text-xs text-muted-foreground">
											{event.actor}
										</p>
										{event.comment && (
											<p className="mt-2 wrap-anywhere whitespace-pre-wrap">
												{event.comment}
											</p>
										)}
									</div>
									<time
										dateTime={event.at}
										className="col-start-2 text-xs tabular-nums text-muted-foreground @md:col-start-3 @md:row-start-1 @md:text-right"
									>
										{formatRequestedAt(event.at)}
									</time>
								</li>
							);
						})}
					</ol>
				)}
			</div>
		</details>
	);
}

export { RequestActivity };
