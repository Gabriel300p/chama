import type { Contact, Period } from "@chama/domain";
import { Button } from "@chama/ui/primitives";
import {
	BellRingingIcon,
	CheckCircleIcon,
	PaperPlaneTiltIcon,
} from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
	panel,
	sectionHeading,
	textLink,
} from "../../../shared/components/styles";
import { dateTime } from "../../../shared/format";
import { selectActivity } from "../models/dashboard";

const labels = {
	created: "pediu um retorno",
	notified: "recebeu um aviso simulado",
	confirmed: "confirmou a conversa",
};
const icons = {
	created: PaperPlaneTiltIcon,
	notified: BellRingingIcon,
	confirmed: CheckCircleIcon,
};
function ActivityList({
	contacts,
	period,
	full = false,
}: {
	contacts: Contact[];
	period: Period;
	full?: boolean;
}) {
	const [limit, setLimit] = useState(60);
	const events = selectActivity(contacts, period);
	return (
		<section className={`activity-panel ${panel}`}>
			<div className="flex flex-wrap items-start justify-between gap-2">
				<div>
					<h2 className={sectionHeading}>
						{full ? "Atividade da operação" : "Atividade recente"}
					</h2>
					<p className="mt-1 text-xs text-muted-foreground">
						Eventos registrados no período selecionado.
					</p>
				</div>
				{!full && (
					<Link to="/atividade" search={{ period }} className={textLink}>
						Ver todas
					</Link>
				)}
			</div>
			{events.length ? (
				<ol className="mt-5 space-y-5">
					{events.slice(0, full ? limit : 4).map((event) => {
						const Icon = icons[event.kind];
						return (
							<li key={event.id} className="flex items-start gap-3">
								<span className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary">
									<Icon
										className={`size-4 ${event.kind === "confirmed" ? "text-[var(--status-attended)]" : "text-muted-foreground"}`}
									/>
								</span>
								<div className="min-w-0 flex-1">
									<p className="text-xs leading-relaxed">
										<strong className="font-semibold">
											{event.kind === "notified" ? event.courier : event.actor}
										</strong>{" "}
										{labels[event.kind]}
									</p>
									<p className="mt-1 text-[11px] text-muted-foreground">
										Pedido {event.reference}
									</p>
									<time
										className="mt-1 block text-[11px] text-muted-foreground"
										dateTime={event.at}
									>
										{dateTime(event.at)}
									</time>
								</div>
							</li>
						);
					})}
				</ol>
			) : (
				<p className="py-10 text-sm text-muted-foreground">
					As novidades aparecem com os primeiros contatos.
				</p>
			)}
			{full && events.length > limit && (
				<Button
					className="mt-6 min-h-12"
					variant="outline"
					onClick={() => setLimit((value) => value + 60)}
				>
					Ver mais atividades
				</Button>
			)}
		</section>
	);
}
export { ActivityList };
