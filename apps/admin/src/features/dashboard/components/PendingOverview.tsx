import { type Contact, needsAttention } from "@chama/domain";
import {
	ArrowUpRightIcon,
	ClockIcon,
	WarningCircleIcon,
} from "@phosphor-icons/react";
import { Link, useSearch } from "@tanstack/react-router";
import { waitingLabel } from "../../../shared/format";
import { contactsSearch } from "../../../shared/navigation";
import { AnimatedNumber } from "./AnimatedNumber";

function PendingOverview({
	pending,
	attentionMinutes,
	now,
}: {
	pending: Contact[];
	attentionMinutes: number;
	now: Date;
}) {
	const raw = useSearch({ strict: false });
	const attention = pending.filter((contact) =>
		needsAttention(contact, attentionMinutes, now.getTime()),
	).length;
	const oldest = pending[0];
	const maxWait = oldest
		? Math.max(
				0,
				Math.floor((now.getTime() - Date.parse(oldest.createdAt)) / 60000),
			)
		: null;
	return (
		<section
			aria-label="Situação atual"
			className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-xl border border-border/60 px-4 py-3 sm:px-5"
		>
			<div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs">
				<p className="font-semibold">Agora</p>
				<p className="inline-flex items-center gap-2 text-muted-foreground">
					<ClockIcon aria-hidden="true" className="size-4" />
					<span
						data-testid="now-pending"
						className="font-semibold text-foreground"
					>
						<AnimatedNumber value={pending.length} />
					</span>{" "}
					aguardando
				</p>
				<p
					className="inline-flex items-center gap-2 text-muted-foreground"
					title={`Atenção após ${attentionMinutes} minutos`}
				>
					<WarningCircleIcon
						aria-hidden="true"
						className="size-4 text-warning"
					/>
					<span
						data-testid="now-attention"
						className="font-semibold text-warning"
					>
						<AnimatedNumber value={attention} />
					</span>{" "}
					{attention === 1 ? "precisa" : "precisam"} de atenção
				</p>
				<p className="text-muted-foreground">
					Maior espera{" "}
					<span
						data-testid="now-wait"
						className="ml-1 font-semibold tabular-nums text-foreground"
					>
						{maxWait === null ? "—" : waitingLabel(maxWait)}
					</span>
				</p>
			</div>
			<Link
				to="/contatos"
				search={contactsSearch(raw, {
					period: "all",
					status: "pending",
					direction: "asc",
				})}
				className="inline-flex min-h-12 items-center gap-1.5 rounded text-xs font-semibold text-foreground underline-offset-4 hover:underline"
			>
				Ver pendências
				<ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
			</Link>
		</section>
	);
}
export { PendingOverview };
