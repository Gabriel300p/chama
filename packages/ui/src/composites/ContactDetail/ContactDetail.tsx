import { CheckIcon, ClockIcon, XIcon } from "@phosphor-icons/react";
import { useId, useRef, useState } from "react";
import { Button } from "../../primitives/Button/Button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogTitle,
} from "../../primitives/ported/dialog";
import { CopyValue } from "./CopyValue";
import type { ContactDetailProps } from "./types";

const date = new Intl.DateTimeFormat("pt-BR", {
	timeZone: "America/Sao_Paulo",
	day: "2-digit",
	month: "2-digit",
	year: "numeric",
	hour: "2-digit",
	minute: "2-digit",
});
const phone = (value: string) =>
	value.replace(/^(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");
const labels = {
	created: "Solicitação registrada",
	notified: "Aviso enviado",
	confirmed: "Conversa confirmada no fluxo anterior",
	return_recorded: "Retorno registrado",
	reopened: "Contato reaberto",
	courier_confirmed: "Retorno informado pelo entregador",
	store_finalized: "Finalizada pela Loja",
	store_dismissed: "Dispensada pela Loja",
	auto_closed: "Loja não confirmou",
};

function ContactDetail({
	contact: active,
	close,
	internalPhone,
	waitingMinutes,
	storeLink,
	courierLink,
	restoreFocus,
	actions,
	eventLabels,
	closeBlocked,
	status,
}: ContactDetailProps) {
	const [retained, setRetained] = useState(active);
	const opener = useRef<HTMLElement | null>(null);
	const title = useRef<HTMLHeadingElement>(null);
	const id = useId();
	if (active && active !== retained) setRetained(active);
	const contact = active ?? retained;
	if (!contact) return null;
	const confirmed =
		contact.status === "attended" || contact.status === "closed";
	const events = contact.events.filter((event) => event.kind !== "notified");
	const dates = [
		{
			label: "Solicitação registrada",
			at: contact.createdAt,
			kinds: ["created"],
		},
		{
			label: "Retorno informado",
			at: contact.courierConfirmedAt ?? contact.attendedAt,
			kinds: ["courier_confirmed", "confirmed", "return_recorded"],
		},
		{
			label: "Solicitação encerrada",
			at: contact.closedAt,
			kinds: [
				"store_finalized",
				"store_dismissed",
				"auto_closed",
				"confirmed",
				"return_recorded",
			],
		},
	];
	const history = [
		...events.map((event) => ({
			...event,
			label: (event.id && eventLabels?.[event.id]) || labels[event.kind],
		})),
		...dates.flatMap(({ label, at, kinds }) =>
			at &&
			!events.some((event) => event.at === at && kinds.includes(event.kind))
				? [
						{
							id: `${contact.id}:${label}:${at}`,
							label,
							at,
							actor: "",
							comment: "",
						},
					]
				: [],
		),
	].sort((first, second) => first.at.localeCompare(second.at));
	return (
		<Dialog
			open={Boolean(active)}
			onOpenChange={(open) => {
				if (!open && !closeBlocked) close();
			}}
		>
			<DialogContent
				showCloseButton={false}
				aria-describedby={`${id}-status`}
				className="flex max-h-[calc(100dvh-2rem)] min-w-0 flex-col gap-0 overflow-hidden rounded-3xl border-border/60 p-0 sm:max-w-4xl motion-reduce:animate-none"
				onOpenAutoFocus={(event) => {
					opener.current =
						document.activeElement instanceof HTMLElement
							? document.activeElement
							: null;
					event.preventDefault();
					title.current?.focus({ preventScroll: true });
				}}
				onCloseAutoFocus={(event) => {
					event.preventDefault();
					if (restoreFocus) restoreFocus(opener.current);
					else if (opener.current?.isConnected) opener.current.focus();
				}}
			>
				<header className="flex shrink-0 items-start justify-between gap-3 border-b border-border/60 px-5 py-4 sm:px-8 sm:py-5">
					<div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
						<div className="flex min-w-0 items-center">
							<DialogTitle
								ref={title}
								tabIndex={-1}
								className="wrap-anywhere font-display text-2xl leading-tight font-medium tracking-tight focus:outline-none"
							>
								Pedido {contact.reference}
							</DialogTitle>
							<CopyValue
								key={contact.id}
								value={contact.reference}
								label="pedido"
							/>
						</div>
						<div id={`${id}-status`}>
							{status ?? (
								<span
									className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${confirmed ? "bg-success/10 text-success" : contact.status === "dismissed" ? "bg-secondary text-muted-foreground" : "bg-warning/10 text-warning"}`}
								>
									{confirmed ? (
										<CheckIcon className="size-3.5" aria-hidden="true" />
									) : (
										<ClockIcon className="size-3.5" aria-hidden="true" />
									)}
									{contact.statusLabel ??
										(contact.status === "awaiting_store"
											? "Aguardando Loja"
											: contact.status === "closed"
												? "Finalizada"
												: confirmed
													? "Retorno informado"
													: contact.status === "dismissed"
														? "Dispensado"
														: "Aguardando entregador")}
								</span>
							)}
						</div>
					</div>
					<DialogClose asChild>
						<Button
							variant="ghost"
							size="icon"
							aria-label="Fechar"
							disabled={closeBlocked}
						>
							<XIcon aria-hidden="true" />
						</Button>
					</DialogClose>
				</header>
				<div className="min-h-0 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-7">
					<div className="grid min-w-0 gap-7 md:grid-cols-[minmax(0,1fr)_16rem] md:grid-rows-[auto_1fr] md:gap-6">
						<section aria-labelledby={`${id}-message`} className="min-w-0">
							<h3
								id={`${id}-message`}
								className="text-sm font-semibold text-muted-foreground"
							>
								Mensagem da loja
							</h3>
							<p className="detail-message mt-3 wrap-anywhere whitespace-pre-wrap text-lg leading-relaxed sm:text-xl">
								{contact.message}
							</p>
							{waitingMinutes !== undefined &&
								(contact.status === "pending" ||
									contact.courierConfirmedAt) && (
									<dl className="mt-5 text-xs text-muted-foreground">
										<div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
											<dt>
												{contact.courierConfirmedAt
													? "Tempo até o retorno"
													: "Tempo aguardando"}
											</dt>
											<dd className="font-medium tabular-nums text-foreground">
												{waitingMinutes} min
											</dd>
										</div>
									</dl>
								)}
							{contact.status === "awaiting_store" &&
								contact.storeReviewDeadlineAt && (
									<p className="mt-5 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
										<ClockIcon
											className="mt-0.5 size-4.5 shrink-0 text-warning"
											aria-hidden="true"
										/>
										<span>
											Encerramento automático em{" "}
											<time
												dateTime={contact.storeReviewDeadlineAt}
												className="font-medium text-foreground"
											>
												{date.format(new Date(contact.storeReviewDeadlineAt))}
											</time>{" "}
											· horário de Brasília.
										</span>
									</p>
								)}
							{actions && <div className="mt-4">{actions}</div>}
						</section>
						<aside
							aria-labelledby={`${id}-participants`}
							className="min-w-0 self-start rounded-2xl bg-secondary/35 p-4 sm:p-5 md:col-start-2 md:row-span-2 md:row-start-1"
						>
							<h3 id={`${id}-participants`} className="text-sm font-semibold">
								Participantes
							</h3>
							<dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 md:grid-cols-1">
								<div className="min-w-0">
									<dt className="text-xs text-muted-foreground">Loja</dt>
									<dd className="mt-1 wrap-anywhere text-sm font-medium">
										{storeLink ?? contact.store}
									</dd>
								</div>
								<div className="min-w-0">
									<dt className="text-xs text-muted-foreground">
										Contato da loja
									</dt>
									<dd className="mt-1 wrap-anywhere text-sm font-medium">
										{contact.contactName || "Equipe da loja"}
									</dd>
								</div>
								<div className="col-span-2 min-w-0 md:col-span-1">
									<dt className="text-xs text-muted-foreground">
										Telefone para retorno
									</dt>
									<dd className="flex flex-wrap items-center gap-1 text-sm font-medium tabular-nums">
										<span>{phone(contact.phone)}</span>
										<CopyValue
											key={`${contact.id}-phone`}
											value={contact.phone}
											label="telefone para retorno"
										/>
									</dd>
								</div>
								<div className="col-span-2 min-w-0 md:col-span-1">
									<dt className="text-xs text-muted-foreground">Entregador</dt>
									<dd className="mt-1 wrap-anywhere text-sm font-medium">
										{courierLink ?? contact.courier}
									</dd>
								</div>
								{internalPhone && (
									<div className="col-span-2 min-w-0 md:col-span-1">
										<dt className="text-xs text-muted-foreground">
											Telefone interno do entregador
										</dt>
										<dd className="flex flex-wrap items-center gap-1 text-sm font-medium tabular-nums">
											<span>{phone(internalPhone)}</span>
											<CopyValue
												key={`${contact.id}-internal`}
												value={internalPhone}
												label="telefone interno do entregador"
											/>
										</dd>
									</div>
								)}
							</dl>
						</aside>
						<section
							aria-labelledby={`${id}-history`}
							className="min-w-0 border-t border-border/60 pt-5 md:col-start-1 md:row-start-2"
						>
							<h3 id={`${id}-history`} className="text-sm font-semibold">
								Histórico do contato
							</h3>
							<p className="sr-only">Horários de Brasília · UTC−3.</p>
							{history.length ? (
								<ol className="mt-5 grid gap-5">
									{history.map((event) => (
										<li
											key={
												event.id ?? `${event.label}-${event.at}-${event.actor}`
											}
											className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1 sm:grid-cols-[auto_minmax(0,1fr)_auto]"
										>
											<span
												className="mt-1.5 size-2 rounded-full bg-muted-foreground/50"
												aria-hidden="true"
											/>
											<div className="min-w-0 text-sm">
												<p className="font-medium">{event.label}</p>
												{event.actor && (
													<p className="mt-1 wrap-anywhere text-xs text-muted-foreground">
														{event.actor}
													</p>
												)}
												{event.comment && (
													<p className="mt-2 wrap-anywhere whitespace-pre-wrap leading-relaxed">
														{event.comment}
													</p>
												)}
											</div>
											<time
												dateTime={event.at}
												className="col-start-2 text-xs tabular-nums text-muted-foreground sm:col-start-3 sm:row-start-1 sm:text-right"
											>
												{date.format(new Date(event.at))}
											</time>
										</li>
									))}
								</ol>
							) : (
								<p className="mt-4 text-sm text-muted-foreground">
									Nenhum evento registrado.
								</p>
							)}
						</section>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
}
export { ContactDetail };
export type { ContactDetailProps, DetailContact } from "./types";
