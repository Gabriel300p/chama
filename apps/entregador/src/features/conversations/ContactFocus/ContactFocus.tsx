import {
	type Contact,
	eventLabel,
	formatPhone,
	lastContactResult,
	minutesWaiting,
} from "@chama/domain";
import { cn } from "@chama/ui/cn";
import {
	ChatCircleDotsIcon,
	CheckIcon,
	MinusCircleIcon,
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
	const finalized = contact.status !== "pending";
	const result = lastContactResult(contact);
	const minutes = minutesWaiting(contact);
	const history = finalized && !completed && !confirming;
	const confirmedAt =
		contact.courierConfirmedAt ??
		contact.closedAt ??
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
			className={
				"contact-card border-0 bg-(--surface) rounded-[32px] p-6 overflow-hidden relative shadow-[0_24px_60px_#00000050] max-374:p-4.75"
			}
			aria-label={`Contato do pedido ${contact.reference}`}
		>
			<div
				className={
					"card-reading touch-pan-y [&.card-dragging]:select-none [&.card-dragging]:cursor-grabbing"
				}
			>
				<div className="contact-heading flex min-w-0 flex-wrap items-center gap-4 max-[374px]:gap-3">
					<div
						className={"store basis-36 grow flex gap-2.75 items-center min-w-0"}
					>
						<StoreMark storeId={contact.storeId} store={contact.store} />
						<div
							className={
								"store-details min-w-0 [&_.phone]:text-size-sm [&_.phone]:leading-[1.4] [&_.phone]:mt-1 [&_.phone]:text-[#c6beb6]"
							}
						>
							<p
								className={
									"store-name text-size-base leading-[1.35] font-[650] tracking-[-0.25px] wrap-anywhere max-374:text-size-body max-374:max-w-none"
								}
							>
								{contact.store}
							</p>
							<p
								className={
									"phone block text-(--muted) text-size-caption tracking-[0.2px] mt-1.25"
								}
							>
								{formatPhone(contact.phone)}
							</p>
						</div>
					</div>
					<h1
						className="max-760:text-size-2xl themed:font-brand-heading themed:font-display order m-0 min-w-0 max-w-full grow text-right font-(family-name:--font-display) text-2xl font-bold leading-tight tracking-tight wrap-anywhere text-(--brand-cream) tabular-nums"
						id={active ? "contact-heading" : undefined}
						tabIndex={-1}
					>
						<span className="mb-1 block text-[10px] font-normal leading-normal tracking-normal text-(--muted)">
							Pedido
						</span>
						{contact.reference}
					</h1>
				</div>
				<div
					className={
						"observation-heading flex justify-between items-baseline gap-4 mt-6 pt-6 border-t [border-top-style:solid] border-t-(--line) [&_.wait]:flex-none [&_.wait]:flex-row [&_.wait]:items-baseline [&_.wait]:flex-nowrap [&_.wait]:whitespace-nowrap [&_.wait]:gap-1 [&_.wait]:m-0 [&_.wait]:min-h-0 [&_.wait]:text-size-xs [&_.wait]:leading-[1.4] [&_.wait_strong]:text-size-body [&_.wait_strong]:text-shadow-[none] [&_~_.message]:mt-3"
					}
				>
					<h2
						className={cn(
							"themed:font-brand-heading themed:font-display",
							"observation-title min-w-0 font-[family-name:var(--font-display)] text-size-lg font-[650] text-(--brand-cream) leading-[1.4] wrap-anywhere",
						)}
					>
						{contact.contactName || "Contato da loja"}
					</h2>
					{history ? (
						<span
							className={
								(!contact.courierConfirmedAt
									? "text-(--muted) "
									: "text-(--confirmed) ") +
								"history-confirmed-status inline-flex items-center gap-1.25 text-size-xs font-[650] whitespace-nowrap [&_svg]:w-4 [&_svg]:h-4 [&_svg]:stroke-[none] [&_svg]:drop-shadow-[0_0_5px_#34d39966]"
							}
						>
							{!contact.courierConfirmedAt ? (
								<MinusCircleIcon aria-hidden="true" />
							) : (
								<CheckIcon weight="bold" aria-hidden="true" />
							)}
							{!contact.courierConfirmedAt
								? "Dispensado"
								: "Conversa confirmada"}
						</span>
					) : (
						<p
							className={`wait flex items-center flex-wrap gap-1.75 mt-5 mx-0 mb-0 text-size-caption leading-normal text-[#bbb3ab] [&_>_svg]:w-3.5 [&_>_svg]:h-3.5 [&_strong]:font-[650] [&.attention]:text-(--attention) [&.attention_strong]:text-shadow-[0_0_16px_#ea580c66] min-h-6 ${minutes >= threshold ? "attention" : ""}`}
						>
							<span>Aguardando há</span> <strong>{minutes} min</strong>
						</p>
					)}
				</div>
				<p
					className={
						"message text-size-[17px] leading-[1.55] text-[#f0ebe6] mt-5 wrap-anywhere"
					}
				>
					{contact.message}
				</p>
			</div>
			{result && (
				<p className="mt-5 text-sm leading-relaxed text-(--muted)">
					{eventLabel(result)} · {result.actor} ·{" "}
					{formatBrasiliaTime(result.at)}
					{result.comment && (
						<span className="mt-1 block whitespace-pre-wrap wrap-anywhere">
							{result.comment}
						</span>
					)}
				</p>
			)}
			<details className="mt-4 text-sm" data-deck-no-drag="">
				<summary className="cursor-pointer py-2 text-(--sage)">
					Histórico do contato
				</summary>
				<ol className="mt-2 grid gap-3">
					{contact.events
						.filter((event) => event.kind !== "notified")
						.map((event) => (
							<li key={event.id} className="border-l border-(--line) pl-3">
								<p>{eventLabel(event)}</p>
								<p className="mt-1 text-xs text-(--muted)">
									{event.actor} · {formatBrasiliaDate(event.at)}{" "}
									{formatBrasiliaTime(event.at)}
								</p>
								{event.comment && (
									<p className="mt-1 whitespace-pre-wrap wrap-anywhere">
										{event.comment}
									</p>
								)}
							</li>
						))}
				</ol>
			</details>
			{history ? (
				<div
					className={
						"contact-history-summary mt-6 pt-5 border-t [border-top-style:solid] border-t-(--line) [&_.call-note]:mt-4.5"
					}
				>
					<p
						className={
							"timeline-timezone text-size-caption text-(--muted) mt-0 mx-0 mb-3.5"
						}
					>
						Horários de Brasília · UTC−3
					</p>
					<dl
						className={
							"contact-timeline grid grid-cols-3 gap-2.5 m-0 [&_.timeline-date]:block [&_.timeline-date]:font-[450] [&_.timeline-date]:text-size-caption [&_.timeline-date]:leading-normal [&_.timeline-date]:font-[family-name:var(--font-body)] [&_.timeline-date]:text-(--muted) [&_.timeline-date]:mt-0.5 [&_dt]:flex [&_dt]:items-center [&_dt]:gap-1.25 [&_dt]:text-(--muted) [&_dt]:text-size-caption [&_dt]:leading-normal [&_dt_svg]:w-3.5 [&_dt_svg]:h-3.5 [&_dt_svg]:stroke-[none] [&_dd]:mt-1.5 [&_dd]:mx-0 [&_dd]:mb-0 [&_dd]:font-[family-name:var(--font-display)] [&_dd]:text-size-lg [&_dd]:font-[650] [&_dd]:tabular-nums [&_.timeline-confirmed_dd]:text-(--confirmed) [&_dd_span]:font-[family-name:var(--font-body)] [&_dd_span]:text-size-caption [&_dd_span]:font-[450] [&_dd_span]:text-(--muted)"
						}
						aria-label="Horários da conversa"
					>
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
						<div
							className={
								!contact.courierConfirmedAt ? undefined : "timeline-confirmed"
							}
						>
							<dt>
								<CheckIcon aria-hidden="true" />
								{contact.courierConfirmedAt ? "Retorno" : "Encerrado"}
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
					<p
						className={
							"call-note text-size-caption leading-normal mt-3 text-(--sage)"
						}
					>
						{!contact.courierConfirmedAt
							? "Dispensa de retorno informada."
							: `Conversa com ${contact.contactName || "a loja"} informada.`}
					</p>
				</div>
			) : (
				<div
					className={
						"contact-actions grid grid-cols-[minmax(0,_1fr)_64px] items-start gap-4 mt-8 [&_.call-action]:w-16 [&_.call-action]:min-w-16 [&_.call-action]:h-16 [&_.call-action]:rounded-full [&_.call-action]:text-(--brand-cream) [&_.call-action]:bg-[linear-gradient(140deg,_#df6824_0%,_#cc570f_44%,_#b7470c_100%)] [&_.call-action]:border-0 [&_.call-action]:shadow-[0_0_24px_#f8803e55,_0_8px_24px_#e968202e] [&_.call-action_svg]:w-6 [&_.call-action_svg]:h-6 [&_.call-action:active]:transform-[scale(0.96)] motion-reduce:[&_.call-action]:duration-80 motion-reduce:[&_.call-action:active]:transform-none"
					}
					data-deck-no-drag=""
				>
					<ConfirmConversation
						contact={contact}
						disabled={disabled}
						onBusy={onBusy}
						completed={onComplete}
					/>
					<a
						className={
							'call-action border border-solid border-[#ffb47f88] rounded-[30px] bg-[linear-gradient(135deg,_#fcaa70,_#ef7937)] text-[#25160e] min-w-28 h-13 flex gap-2.25 items-center justify-center shadow-[0_0_20px_#ea580c35,_0_8px_24px_#ea580c15,_inset_0_1px_#ffe8d540] text-size-sm font-[750] relative [&_svg]:w-5.25 [&_svg]:h-5.25 [&_svg]:stroke-[1.8] no-underline shrink-0 [&_svg]:stroke-[none] [&[aria-disabled="true"]]:pointer-events-none [&[aria-disabled="true"]]:opacity-50'
						}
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
