import type { Contact } from "@chama/domain";
import {
	BellRingingIcon,
	CheckCircleIcon,
	PaperPlaneTiltIcon,
} from "@phosphor-icons/react";
import { formatRequestedAt } from "../../model/history";

const labels = {
	created: "Solicitação registrada",
	notified: "Aviso interno simulado",
	confirmed: "Conversa confirmada",
};
const icons = {
	created: PaperPlaneTiltIcon,
	notified: BellRingingIcon,
	confirmed: CheckCircleIcon,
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
						<li
							key={`${event.kind}-${event.at}`}
							className="flex items-start gap-3"
						>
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
								<p className="font-medium">{labels[event.kind]}</p>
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
