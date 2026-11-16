import { useAdminOperationSettings } from "@chama/data";
import {
	type Contact,
	DEFAULT_ATTENTION_MINUTES,
	minutesWaiting,
} from "@chama/domain";
import { ArrowUpRightIcon, CheckCircleIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { AttentionBadge } from "../../../shared/components/AttentionBadge";
import {
	panel,
	sectionHeading,
	textLink,
} from "../../../shared/components/styles";
import { waitingLabel } from "../../../shared/format";

function PendingContacts({
	pending,
	open,
}: {
	pending: Contact[];
	open: (id: string) => void;
}) {
	const operation = useAdminOperationSettings();
	const attentionMinutes =
		operation.data?.attentionMinutes ?? DEFAULT_ATTENTION_MINUTES;
	return (
		<section className={panel}>
			<div className="flex flex-wrap items-start justify-between gap-2">
				<div>
					<h2 className={sectionHeading}>Aguardando uma conversa</h2>
					<p className="mt-1 text-xs text-muted-foreground">
						Todas as pendências, das mais antigas às mais recentes.
					</p>
				</div>
				<Link
					className={textLink}
					to="/contatos"
					search={{
						status: "pending",
						period: "all",
						page: 1,
						sort: "createdAt",
						direction: "asc",
					}}
				>
					Ver todos <ArrowUpRightIcon className="size-4" />
				</Link>
			</div>
			{pending.length ? (
				<ul
					aria-label="Contatos aguardando conversa"
					className="mt-4 divide-y divide-border/40"
				>
					{pending.slice(0, 3).map((contact) => (
						<li key={contact.id}>
							<button
								type="button"
								onClick={() => open(contact.id)}
								className="flex w-full items-center gap-3 rounded-lg py-5 text-left transition-colors hover:bg-secondary/50"
							>
								<span className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary text-xs font-medium text-muted-foreground">
									{contact.store
										.split(" ")
										.map((part) => part[0])
										.slice(0, 2)
										.join("")}
								</span>
								<div className="min-w-0 flex-1">
									<p className="text-sm font-semibold">
										Pedido {contact.reference}
									</p>
									<p className="mt-1 text-xs text-muted-foreground">
										{contact.store} · {contact.courier.split(" ")[0]}
									</p>
									<AttentionBadge
										contact={contact}
										minutes={attentionMinutes}
									/>
								</div>
								<span className="shrink-0 text-xs text-[var(--status-pending)]">
									Há {waitingLabel(minutesWaiting(contact))}
								</span>
								<ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground" />
							</button>
						</li>
					))}
				</ul>
			) : (
				<p className="flex items-center gap-3 py-10 text-sm text-muted-foreground">
					<CheckCircleIcon className="size-5 shrink-0 text-[var(--status-attended)]" />
					Tudo em dia por aqui. Nenhum retorno pendente.
				</p>
			)}
		</section>
	);
}
export { PendingContacts };
