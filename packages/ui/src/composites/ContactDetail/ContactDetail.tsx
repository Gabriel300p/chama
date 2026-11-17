import {
	CheckIcon,
	ClockIcon,
	PaperPlaneTiltIcon,
	PhoneIcon,
	StorefrontIcon,
	UserIcon,
	XIcon,
} from "@phosphor-icons/react";
import { Dialog } from "radix-ui";
import { useRef, useState } from "react";
import { Button } from "../../primitives/Button/Button";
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
	if (active && active !== retained) setRetained(active);
	const contact = active ?? retained;
	const opener = useRef<HTMLElement | null>(null);
	const confirmed =
		contact?.status === "attended" || contact?.status === "closed";
	const events =
		contact?.events
			.filter((event) => event.kind !== "notified")
			.sort((a, b) => a.at.localeCompare(b.at)) ?? [];
	return (
		<Dialog.Root
			open={Boolean(active)}
			onOpenChange={(open) => {
				if (!open && !closeBlocked) close();
			}}
		>
			<Dialog.Portal>
				<Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 duration-200 motion-reduce:animate-none" />
				<Dialog.Content
					className="fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-3xl border border-border/60 bg-card text-foreground shadow-2xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95 duration-200 motion-reduce:animate-none"
					onOpenAutoFocus={() => {
						opener.current =
							document.activeElement instanceof HTMLElement
								? document.activeElement
								: null;
					}}
					onCloseAutoFocus={(event) => {
						event.preventDefault();
						if (restoreFocus) restoreFocus(opener.current);
						else if (opener.current?.isConnected) opener.current.focus();
					}}
				>
					<header className="flex shrink-0 items-start justify-between gap-3 border-b border-border/60 px-5 py-5 sm:px-8 sm:py-6">
						<div className="min-w-0">
							<div className="flex flex-wrap items-center gap-x-2">
								<Dialog.Title className="break-words font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
									Pedido {contact?.reference}
								</Dialog.Title>
								{contact && (
									<CopyValue
										key={contact.id}
										value={contact.reference}
										label="pedido"
									/>
								)}
								{status}
							</div>
							<Dialog.Description className="mt-1 text-sm text-muted-foreground">
								{contact?.store}
							</Dialog.Description>
							{!status && (
								<p
									className={`mt-3 inline-flex items-center gap-2 text-xs font-medium ${confirmed ? "text-success" : contact?.status === "dismissed" ? "text-muted-foreground" : "text-warning"}`}
								>
									{confirmed ? (
										<CheckIcon className="size-4" />
									) : (
										<ClockIcon className="size-4" />
									)}
									{contact?.statusLabel ??
										(contact?.status === "awaiting_store"
											? "Aguardando Loja"
											: contact?.status === "closed"
												? "Finalizada"
												: confirmed
													? "Retorno informado"
													: contact?.status === "dismissed"
														? "Dispensado"
														: "Aguardando entregador")}
								</p>
							)}
						</div>
						<Dialog.Close asChild>
							<Button
								variant="ghost"
								size="icon"
								className="size-11 min-h-11"
								aria-label="Fechar"
								disabled={closeBlocked}
							>
								<XIcon />
							</Button>
						</Dialog.Close>
					</header>
					{contact && (
						<div className="min-h-0 overflow-y-auto overscroll-contain">
							<div className="grid md:grid-cols-[minmax(0,1fr)_18rem]">
								<div className="min-w-0 px-5 py-6 sm:px-8 md:col-start-1 md:row-start-1">
									<h2 className="themed:font-brand-heading themed:font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
										Mensagem da loja
									</h2>
									<p
										className={
											"mx-0 mb-6 detail-message mt-4 whitespace-pre-wrap break-words text-lg leading-relaxed sm:text-xl"
										}
									>
										{contact.message}
									</p>
									<dl className="mt-6 grid gap-4 rounded-2xl bg-secondary/50 p-4 text-xs sm:grid-cols-2">
										{contact.createdAt && (
											<div>
												<dt className="text-muted-foreground">Solicitado em</dt>
												<dd className="mt-1.5 font-medium">
													<time dateTime={contact.createdAt}>
														{date.format(new Date(contact.createdAt))}
													</time>
												</dd>
											</div>
										)}
										{contact.courierConfirmedAt && (
											<div>
												<dt className="text-muted-foreground">
													Retorno informado em
												</dt>
												<dd className="mt-1.5 font-medium">
													<time dateTime={contact.courierConfirmedAt}>
														{date.format(new Date(contact.courierConfirmedAt))}
													</time>
												</dd>
											</div>
										)}
										{contact.status === "pending" && (
											<div>
												<dt className="text-muted-foreground">
													Tempo aguardando
												</dt>
												<dd className="mt-1.5 font-medium">
													{waitingMinutes !== undefined
														? `${waitingMinutes} min`
														: "Ainda pendente"}
												</dd>
											</div>
										)}
										{contact.closedAt && (
											<div>
												<dt className="text-muted-foreground">Encerrada em</dt>
												<dd className="mt-1.5 font-medium">
													<time dateTime={contact.closedAt}>
														{date.format(new Date(contact.closedAt))}
													</time>
												</dd>
											</div>
										)}
										{contact.status === "awaiting_store" &&
											contact.storeReviewDeadlineAt && (
												<div>
													<dt className="text-muted-foreground">
														Prazo para decisão da Loja
													</dt>
													<dd className="mt-1.5 font-medium">
														<time dateTime={contact.storeReviewDeadlineAt}>
															{date.format(
																new Date(contact.storeReviewDeadlineAt),
															)}
														</time>
													</dd>
												</div>
											)}
										{contact.courierConfirmedAt &&
											waitingMinutes !== undefined && (
												<div>
													<dt className="text-muted-foreground">
														Tempo até o retorno
													</dt>
													<dd className="mt-1.5 font-medium">
														{waitingMinutes} min
													</dd>
												</div>
											)}
									</dl>
								</div>
								<aside
									aria-label="Participantes do contato"
									className="min-w-0 border-y border-border/60 bg-secondary/20 px-5 py-6 sm:px-8 md:col-start-2 md:row-span-2 md:row-start-1 md:border-y-0 md:border-l md:px-6"
								>
									<h2 className="themed:font-brand-heading themed:font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
										Participantes
									</h2>
									<dl className="mt-5 space-y-5 text-sm">
										<div>
											<dt className="flex items-center gap-2 text-xs text-muted-foreground">
												<StorefrontIcon className="size-4" />
												Loja
											</dt>
											<dd className="mt-2 break-words font-medium">
												{storeLink ?? contact.store}
											</dd>
										</div>
										<div>
											<dt className="text-xs text-muted-foreground">
												Contato da loja
											</dt>
											<dd className="mt-2 break-words">
												{contact.contactName || "Equipe da loja"}
											</dd>
										</div>
										<div>
											<dt className="flex items-center gap-2 text-xs text-muted-foreground">
												<PhoneIcon className="size-4" />
												Telefone para retorno
											</dt>
											<dd className="mt-1 flex flex-wrap items-center gap-x-1">
												<span className="select-all tabular-nums">
													{phone(contact.phone)}
												</span>
												<CopyValue
													key={`${contact.id}-phone`}
													value={contact.phone}
													label="telefone para retorno"
												/>
											</dd>
										</div>
										<div className="border-t border-border/60 pt-5">
											<dt className="flex items-center gap-2 text-xs text-muted-foreground">
												<UserIcon className="size-4" />
												Entregador
											</dt>
											<dd className="mt-2 break-words font-medium">
												{courierLink ?? contact.courier}
											</dd>
										</div>
										{internalPhone && (
											<div>
												<dt className="text-xs text-muted-foreground">
													Telefone interno do entregador
												</dt>
												<dd className="mt-1 flex flex-wrap items-center gap-x-1">
													<span className="select-all tabular-nums">
														{phone(internalPhone)}
													</span>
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
									aria-label="Histórico do contato"
									className="min-w-0 px-5 pb-7 pt-6 sm:px-8 md:col-start-1 md:row-start-2 md:pt-0"
								>
									<h2 className="themed:font-brand-heading themed:font-display font-display text-base font-semibold">
										Histórico do contato
									</h2>
									{contact.storeReviewDeadlineAt &&
										contact.status === "awaiting_store" && (
											<p className="my-4 text-sm text-muted-foreground">
												Avaliação até{" "}
												{date.format(new Date(contact.storeReviewDeadlineAt))} ·
												horário de Brasília. Sem decisão, haverá encerramento
												automático.
											</p>
										)}
									{actions}
									{events.length ? (
										<ol className="mt-5 space-y-5">
											{events.map((event) => (
												<li
													key={
														event.id ??
														`${event.kind}-${event.at}-${event.actor}`
													}
													className="flex items-start gap-3"
												>
													<span
														className={`grid size-8 shrink-0 place-items-center rounded-full ${event.kind === "confirmed" ? "bg-success/10 text-success" : "bg-secondary text-muted-foreground"}`}
													>
														{event.kind === "confirmed" ? (
															<CheckIcon className="size-4" />
														) : (
															<PaperPlaneTiltIcon className="size-4" />
														)}
													</span>
													<div className="min-w-0 text-sm">
														<p className="font-medium">
															{(event.id && eventLabels?.[event.id]) ||
																(event.kind === "confirmed"
																	? "Conversa confirmada"
																	: event.kind === "reopened"
																		? "Contato reaberto"
																		: event.kind === "return_recorded"
																			? "Retorno registrado"
																			: "Solicitação registrada")}
														</p>
														<p className="mt-1 break-words text-xs text-muted-foreground">
															{event.actor}
														</p>
														<time
															dateTime={event.at}
															className="mt-1 block text-xs tabular-nums text-muted-foreground"
														>
															{date.format(new Date(event.at))}
														</time>
														{event.comment && (
															<p className="mt-2 whitespace-pre-wrap break-words text-sm">
																{event.comment}
															</p>
														)}
													</div>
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
					)}
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
export { ContactDetail };
export type { ContactDetailProps, DetailContact } from "./types";
