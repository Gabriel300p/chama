import type { Contact } from "@chama/domain";
import {
	BellRingingIcon,
	CheckCircleIcon,
	PaperPlaneTiltIcon,
} from "@phosphor-icons/react";
import { formatRequestedAt } from "../../model/history";
import { Styles } from "./styles";

const Labels = {
	created: "Solicitação registrada",
	notified: "Aviso interno simulado",
	confirmed: "Conversa confirmada",
};
const Icons = {
	created: PaperPlaneTiltIcon,
	notified: BellRingingIcon,
	confirmed: CheckCircleIcon,
};
function RequestActivity({ events }: { events: Contact["events"] }) {
	return (
		<section aria-label="Atividade do contato">
			<h3 className={Styles.timelineTitle}>Atividade do contato</h3>
			<ol className={Styles.timeline}>
				{events.map((event) => {
					const Icon = Icons[event.kind];
					return (
						<li key={`${event.kind}-${event.at}`} className={Styles.event}>
							<Icon className={Styles.eventIcon} aria-hidden="true" />
							<div className={Styles.eventCopy}>
								<p className={Styles.eventTitle}>{Labels[event.kind]}</p>
								{event.actor !== Labels[event.kind] && (
									<p className={Styles.eventTime}>{event.actor}</p>
								)}
								<time dateTime={event.at} className={Styles.eventTime}>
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
