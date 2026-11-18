import { type Contact, needsAttention } from "@chama/domain";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { waitingLabel } from "../../../shared/format";
import { DashboardEmptyState } from "./DashboardEmptyState";

function PendingContacts({
	pending,
	open,
	attentionMinutes,
	now,
}: {
	pending: Contact[];
	open: (id: string) => void;
	attentionMinutes: number;
	now: Date;
}) {
	return (
		<section
			aria-labelledby="pending-heading"
			className="h-full min-w-0 rounded-2xl border border-border/60 bg-card p-5 sm:p-6"
		>
			<h2
				id="pending-heading"
				className="themed:font-brand-heading themed:font-display font-display text-lg font-semibold"
			>
				Mais tempo aguardando
			</h2>
			<p className="mt-2 text-xs leading-relaxed text-muted-foreground">
				Agora · pendências de qualquer data.
			</p>
			{pending.length ? (
				<ol
					aria-label="Contatos aguardando conversa"
					className="mt-3 divide-y divide-border/50"
				>
					{pending.slice(0, 3).map((contact) => (
						<li key={contact.id}>
							<button
								type="button"
								onClick={() => open(contact.id)}
								aria-label={`Ver pedido ${contact.reference}`}
								className="flex min-h-20 w-full items-center justify-between gap-3 rounded-lg py-3 text-left transition-colors hover:bg-secondary/50 motion-reduce:transition-none"
							>
								<span className="min-w-0">
									<span className="inline-flex items-center gap-1.5 text-sm font-semibold">
										Pedido {contact.reference}
										<ArrowUpRightIcon
											aria-hidden="true"
											className="size-3 shrink-0"
										/>
									</span>
									<span className="mt-2 block text-xs leading-relaxed text-muted-foreground">
										{contact.store}
									</span>
								</span>
								<span
									className={`shrink-0 text-right text-xs font-semibold tabular-nums ${needsAttention(contact, attentionMinutes, now.getTime()) ? "text-warning" : "text-foreground"}`}
								>
									{waitingLabel(
										Math.max(
											0,
											Math.floor(
												(now.getTime() - Date.parse(contact.createdAt)) / 60000,
											),
										),
									)}
								</span>
							</button>
						</li>
					))}
				</ol>
			) : (
				<DashboardEmptyState
					illustration="pending"
					title="Nenhum retorno pendente."
					description="Quando uma loja pedir retorno, você acompanha a espera por aqui."
				/>
			)}
			<p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
				Atenção após {attentionMinutes} min.
			</p>
		</section>
	);
}
export { PendingContacts };
