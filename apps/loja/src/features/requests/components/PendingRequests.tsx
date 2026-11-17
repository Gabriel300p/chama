import type { Contact } from "@chama/domain";
import { ArrowUpRightIcon, ClockIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { useMinuteClock } from "../hooks/useMinuteClock";
import { pendingContacts } from "../model/pending";
import { RequesterSearchSchema } from "../schemas/search";
import { JourneyCard } from "./JourneyCard/JourneyCard";
import { PendingRequestRow } from "./PendingRequestRow";

function PendingRequests({
	contacts,
	open,
	selectedId,
	disabled,
}: {
	contacts: Contact[];
	open: (id: string) => void;
	selectedId?: string;
	disabled: boolean;
}) {
	const pending = useMemo(() => pendingContacts(contacts), [contacts]);
	const now = useMinuteClock();
	return (
		<aside
			className="min-w-0 rounded-2xl bg-card p-5 md:rounded-3xl md:p-7"
			aria-labelledby="pending-title"
		>
			<div className="mb-5 flex items-start justify-between gap-3">
				<div className="min-w-0 flex-1">
					<h2
						id="pending-title"
						className="themed:font-brand-heading themed:font-display font-display text-xl font-medium tracking-tight"
					>
						{pending.length
							? "Solicitações em aberto"
							: "Da loja ao entregador"}
					</h2>
					{pending.length > 0 && (
						<p className="mt-1 text-xs leading-relaxed text-muted-foreground">
							{pending.length === 1
								? "Uma solicitação aguardando retorno ou sua decisão."
								: "Escolha uma solicitação para acompanhar o retorno."}
						</p>
					)}
				</div>
				{pending.length > 0 && (
					<span className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-warning/10 px-2.5 text-xs font-semibold tabular-nums text-warning">
						<ClockIcon size={14} aria-hidden="true" />
						{pending.length}
						<span className="sr-only"> solicitações pendentes</span>
					</span>
				)}
			</div>
			{pending.length > 0 ? (
				<ul
					className="grid gap-2 min-[900px]:max-h-[38rem] min-[900px]:overflow-y-auto min-[900px]:overscroll-contain"
					aria-label="Solicitações pendentes"
				>
					{pending.map((contact) => (
						<PendingRequestRow
							key={contact.id}
							contact={contact}
							open={open}
							selected={contact.id === selectedId}
							disabled={disabled}
							now={now}
						/>
					))}
				</ul>
			) : (
				<JourneyCard />
			)}
			<Link
				className="mt-5 flex min-h-12 items-center justify-between gap-3 rounded-lg text-sm font-semibold text-primary-hover hover:underline"
				to="/contatos"
				search={(previous) => RequesterSearchSchema.parse(previous)}
			>
				Ver todos os contatos
				<ArrowUpRightIcon size={16} aria-hidden="true" />
			</Link>
			{pending.length > 0 && (
				<p className="mt-1 text-xs leading-relaxed text-muted-foreground">
					As solicitações encerradas ficam disponíveis no histórico.
				</p>
			)}
		</aside>
	);
}

export { PendingRequests };
