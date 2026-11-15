import { type Contact, inPeriod, type Period, timeLabel } from "@chama/domain";
import { Button } from "@chama/ui";
import {
	BellRingingIcon,
	CheckCircleIcon,
	PaperPlaneTiltIcon,
} from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

const Labels = {
	created: "pediu um retorno",
	notified: "teve um aviso simulado",
	confirmed: "confirmou a conversa",
};
const Icons = {
	created: PaperPlaneTiltIcon,
	notified: BellRingingIcon,
	confirmed: CheckCircleIcon,
};
function Activity({
	contacts,
	period,
	full = false,
}: {
	contacts: Contact[];
	period: Period;
	full?: boolean;
}) {
	const [limit, setLimit] = useState(60);
	const events = contacts
		.flatMap((c) =>
			c.events.map((e) => ({
				...e,
				id: `${c.id}-${e.kind}`,
				reference: c.reference,
				courier: c.courier,
			})),
		)
		.filter((e) => inPeriod(e.at, period))
		.sort((a, b) => b.at.localeCompare(a.at));
	return (
		<section className="activity-panel">
			<div className="section-title">
				<h2>{full ? "Atividade da operação" : "Últimas novidades"}</h2>
				{!full && (
					<Link
						className="text-link"
						to="/atividade"
						search={(prev: Record<string, unknown>) => ({ ...prev, period })}
					>
						Ver todas
					</Link>
				)}
			</div>
			{events.length ? (
				<ol className="activity-list">
					{events.slice(0, full ? limit : 4).map((e) => {
						const Icon = Icons[e.kind];
						return (
							<li key={e.id}>
								<span className="activity-icon" data-kind={e.kind}>
									<Icon size={18} aria-hidden="true" />
								</span>
								<div>
									<p>
										<strong>
											{e.kind === "notified" ? e.courier : e.actor}
										</strong>{" "}
										{Labels[e.kind]}
									</p>
									<span>Pedido {e.reference}</span>
								</div>
								<time dateTime={e.at}>
									{period !== "today" &&
										`${new Date(e.at).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit" })} · `}
									{timeLabel(e.at)}
								</time>
							</li>
						);
					})}
				</ol>
			) : (
				<p className="empty-copy">
					As novidades aparecem com os primeiros contatos.
				</p>
			)}
			{full && events.length > limit && (
				<Button variant="outline" onClick={() => setLimit((n) => n + 60)}>
					Ver mais atividades
				</Button>
			)}
		</section>
	);
}
export { Activity };
