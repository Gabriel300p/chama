import { type Contact, eventLabel, formatPhone } from "@chama/domain";
import { Button } from "@chama/ui/button";
import { CopyValue } from "@chama/ui/composites";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogTitle,
} from "@chama/ui/dialog";
import { ClockIcon, XIcon } from "@phosphor-icons/react";
import { useId, useRef, useState } from "react";
import { formatRequestedAt } from "../model/history";
import { RequestStatus } from "./RequestStatus";

function RequestDetails({
	contact: active,
	close,
}: {
	contact?: Contact;
	close: () => void;
}) {
	const [retained, setRetained] = useState(active);
	const opener = useRef<HTMLElement | null>(null);
	const title = useRef<HTMLHeadingElement>(null);
	const id = useId();

	if (active && active !== retained) setRetained(active);
	const contact = active ?? retained;
	if (!contact) return null;

	const events = contact.events.filter((event) => event.kind !== "notified");
	const dates = [
		{
			label: "Solicitação registrada",
			at: contact.createdAt,
			kinds: ["created"],
		},
		{
			label: "Retorno informado",
			at: contact.courierConfirmedAt,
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
		...events.map((event) => ({ ...event, label: eventLabel(event) })),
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
		<Dialog open={Boolean(active)} onOpenChange={(open) => !open && close()}>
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
					const content = document.getElementById("content");
					if (
						opener.current?.isConnected &&
						content?.contains(opener.current)
					) {
						opener.current.focus();
						return;
					}
					const field = content?.querySelector<HTMLInputElement>(
						'input[name="reference"]',
					);
					(field ?? content)?.focus();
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
							<RequestStatus contact={contact} />
						</div>
					</div>
					<DialogClose asChild>
						<Button variant="ghost" size="icon" aria-label="Fechar">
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
							<p className="mt-3 wrap-anywhere whitespace-pre-wrap text-lg leading-relaxed sm:text-xl">
								{contact.message}
							</p>
							{contact.status === "awaiting_store" &&
								contact.storeReviewDeadlineAt && (
									<p className="mt-6 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
										<ClockIcon
											size={18}
											className="mt-0.5 shrink-0 text-warning"
											aria-hidden="true"
										/>
										<span>
											Encerramento automático em{" "}
											<time
												dateTime={contact.storeReviewDeadlineAt}
												className="font-medium text-foreground"
											>
												{formatRequestedAt(contact.storeReviewDeadlineAt)}
											</time>{" "}
											· horário de Brasília.
										</span>
									</p>
								)}
							{contact.closureKind === "automatic" && (
								<p className="mt-4 text-sm text-muted-foreground">
									Loja não confirmou o retorno no prazo.
								</p>
							)}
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
										{contact.store}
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
										<span>{formatPhone(contact.phone)}</span>
										<CopyValue
											key={contact.id}
											value={contact.phone}
											label="telefone para retorno"
										/>
									</dd>
								</div>
								<div className="col-span-2 min-w-0 md:col-span-1">
									<dt className="text-xs text-muted-foreground">Entregador</dt>
									<dd className="mt-1 wrap-anywhere text-sm font-medium">
										{contact.courier}
									</dd>
								</div>
							</dl>
						</aside>
						<section
							aria-labelledby={`${id}-history`}
							className="min-w-0 border-t border-border/60 pt-5 md:col-start-1 md:row-start-2"
						>
							<h3 id={`${id}-history`} className="text-sm font-semibold">
								Histórico do contato
							</h3>
							<ol className="mt-5 grid gap-5">
								{history.map((event) => (
									<li
										key={event.id}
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
											{formatRequestedAt(event.at)}
										</time>
									</li>
								))}
							</ol>
						</section>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
}

export { RequestDetails };
