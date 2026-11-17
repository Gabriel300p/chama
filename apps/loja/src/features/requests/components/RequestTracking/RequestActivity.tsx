import { type Contact, eventLabel } from "@chama/domain";
import {
	BellRingingIcon,
	CheckCircleIcon,
	PaperPlaneTiltIcon,
} from "@phosphor-icons/react";
import { formatRequestedAt } from "../../model/history";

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

function RequestActivity({ events }: { events: Contact["events"] }) {
	return (
		<section aria-label="Atividade do contato">
			<h3 className="themed:font-brand-heading themed:font-display mb-5 text-sm font-semibold">
				Atividade do contato
			</h3>
			<ol className="grid gap-5">
				{events.map((event) => {
					const Icon = icons[event.kind];
					return (
						<li key={event.id} className="flex items-start gap-3">
							<span
								className={
									event.kind === "confirmed"
										? "grid size-8 shrink-0 place-items-center rounded-full bg-success/10 text-success"
										: "grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-muted-foreground"
								}
							>
								<Icon size={16} aria-hidden="true" />
							</span>
							<div className="min-w-0 text-sm">
								<p className="font-medium">{eventLabel(event)}</p>
								<p className="mt-1 text-xs text-muted-foreground">
									{event.actor}
								</p>
								{event.comment && (
									<p className="mt-2 whitespace-pre-wrap break-words">
										{event.comment}
									</p>
								)}
								<time
									dateTime={event.at}
									className="mt-1 block text-xs text-muted-foreground"
								>
									{formatRequestedAt(event.at)}
								</time>
							</div>
						</li>
					);
				})}
			</ol>
		</section>
	);
}

export { RequestActivity };
