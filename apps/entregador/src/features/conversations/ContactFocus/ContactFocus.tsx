import { type Contact, formatPhone, minutesWaiting } from "@chama/domain";
import {
	ChatCircleDotsIcon,
	CheckIcon,
	PhoneIcon,
	TimerIcon,
} from "@phosphor-icons/react";
import { StoreMark } from "../../../shared/StoreMark";
import { formatBrasiliaDate, formatBrasiliaTime } from "../../../shared/time";
import { ConfirmConversation } from "../ConfirmConversation/ConfirmConversation";

function ContactFocus({
	contact,
	threshold,
	completed,
	onComplete,
	onBusy,
	disabled,
	confirming,
	active = true,
}: {
	contact: Contact;
	threshold: number;
	completed: boolean;
	onComplete: () => void;
	onBusy: (busy: boolean) => void;
	disabled: boolean;
	confirming: boolean;
	active?: boolean;
}) {
	const attended = contact.status === "attended";
	const minutes = minutesWaiting(contact);
	const history = attended && !completed && !confirming;
	const confirmedAt =
		contact.attendedAt ??
		contact.events.find((event) => event.kind === "confirmed")?.at;
	const duration = confirmedAt
		? Math.max(
				0,
				Math.floor(
					(Date.parse(confirmedAt) - Date.parse(contact.createdAt)) / 60000,
				),
			)
		: null;
	return (
		<article
			className="contact-card border-0 bg-(--surface)"
			aria-label={`Contato do pedido ${contact.reference}`}
		>
			<div className="card-reading">
				<div className="contact-heading flex min-w-0 flex-wrap items-center gap-4 max-[374px]:gap-3">
					<div className="store basis-36 grow">
						<StoreMark storeId={contact.storeId} store={contact.store} />
						<div className="store-details">
							<p className="store-name">{contact.store}</p>
							<p className="phone">{formatPhone(contact.phone)}</p>
						</div>
					</div>
					<h1
						className="order m-0 min-w-0 max-w-full grow text-right font-(family-name:--font-display) text-2xl font-bold leading-tight tracking-tight wrap-anywhere text-(--brand-cream) tabular-nums"
						id={active ? "contact-heading" : undefined}
						tabIndex={-1}
					>
						<span className="mb-1 block text-[10px] font-normal leading-normal tracking-normal text-(--muted)">
							Pedido
						</span>
						{contact.reference}
					</h1>
				</div>
				<div className="observation-heading">
					<h2 className="observation-title">
						{contact.contactName || "Contato da loja"}
					</h2>
					{history ? (
						<span className="history-confirmed-status">
							<CheckIcon weight="bold" aria-hidden="true" />
							Confirmada
						</span>
					) : (
						<p className={`wait ${minutes >= threshold ? "attention" : ""}`}>
							<span>Aguardando há</span> <strong>{minutes} min</strong>
						</p>
					)}
				</div>
				<p className="message">{contact.message}</p>
			</div>
			{history ? (
				<div className="contact-history-summary">
					<p className="timeline-timezone">Horários de Brasília · UTC−3</p>
					<dl className="contact-timeline" aria-label="Horários da conversa">
						<div>
							<dt>
								<ChatCircleDotsIcon aria-hidden="true" />
								Solicitado
							</dt>
							<dd>
								<time dateTime={contact.createdAt}>
									{formatBrasiliaTime(contact.createdAt)}
								</time>
								<small className="timeline-date">
									{formatBrasiliaDate(contact.createdAt)}
								</small>
							</dd>
						</div>
						<div className="timeline-confirmed">
							<dt>
								<CheckIcon aria-hidden="true" />
								Confirmado
							</dt>
							<dd>
								{confirmedAt ? (
									<>
										<time dateTime={confirmedAt}>
											{formatBrasiliaTime(confirmedAt)}
										</time>
										<small className="timeline-date">
											{formatBrasiliaDate(confirmedAt)}
										</small>
									</>
								) : (
									"—"
								)}
							</dd>
						</div>
						<div>
							<dt>
								<TimerIcon aria-hidden="true" />
								Espera
							</dt>
							<dd>
								{duration ?? "—"}
								<span> min</span>
							</dd>
						</div>
					</dl>
					<p className="call-note">
						Conversa com {contact.contactName || "a loja"} confirmada.
					</p>
				</div>
			) : (
				<div className="contact-actions" data-deck-no-drag="">
					<ConfirmConversation
						contact={contact}
						disabled={disabled}
						onBusy={onBusy}
						completed={onComplete}
					/>
					<a
						className="call-action"
						href={completed ? undefined : `tel:+55${contact.phone}`}
						aria-label={`Ligar para ${contact.contactName || contact.store}`}
						aria-disabled={completed || undefined}
						tabIndex={completed ? -1 : undefined}
					>
						<PhoneIcon weight="fill" aria-hidden="true" />
					</a>
				</div>
			)}
		</article>
	);
}
export { ContactFocus };
