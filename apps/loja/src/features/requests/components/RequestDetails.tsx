import { type Contact, formatPhone } from "@chama/domain";
import { Button } from "@chama/ui/button";
import { CopyValue } from "@chama/ui/composites";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogTitle,
} from "@chama/ui/dialog";
import { XIcon } from "@phosphor-icons/react";
import { useId, useRef, useState } from "react";
import { formatRequestedAt } from "../model/history";
import { RequestStatus } from "./RequestStatus";
import { RequestActivity } from "./RequestTracking/RequestActivity";
import { StoreDecision } from "./StoreDecision";

function RequestDetails({
	contact: active,
	close,
}: {
	contact?: Contact;
	close: () => void;
}) {
	const [busy, setBusy] = useState(false);
	const [retained, setRetained] = useState(active);
	const opener = useRef<HTMLElement | null>(null);
	const title = useRef<HTMLHeadingElement>(null);
	const id = useId();

	if (active && active !== retained) setRetained(active);
	const contact = active ?? retained;
	if (!contact) return null;

	const events = contact.events
		.filter((event) => event.kind !== "notified")
		.sort((first, second) => first.at.localeCompare(second.at));
	const datesWithoutEvents = [
		{ label: "Solicitado em", at: contact.createdAt },
		{ label: "Retorno informado em", at: contact.courierConfirmedAt },
		{ label: "Encerrada em", at: contact.closedAt },
	].flatMap(({ label, at }) =>
		at && !events.some((event) => event.at === at) ? [{ label, at }] : [],
	);

	return (
		<Dialog
			open={Boolean(active)}
			onOpenChange={(open) => !open && !busy && close()}
		>
			<DialogContent
				showCloseButton={false}
				aria-describedby={`${id}-status`}
				className="max-h-[calc(100dvh-2rem)] min-w-0 scroll-pt-36 gap-5 overflow-y-auto overscroll-contain rounded-3xl border-border/60 p-5 sm:max-w-2xl sm:gap-6 sm:p-7 motion-reduce:animate-none"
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
				<StoreDecision
					key={`${contact.operationSessionId}:${contact.id}`}
					contact={contact}
					onBusy={setBusy}
					renderHeader={(action) => (
						<header className="sticky top-0 z-10 -mx-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 bg-card px-5 pb-2 sm:-mx-7 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-x-3 sm:px-7">
							<div className="col-start-1 row-start-1 grid min-w-0 justify-items-start gap-1">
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
								<div
									id={`${id}-status`}
									className="grid justify-items-start gap-1"
								>
									<RequestStatus contact={contact} />
									{contact.closureKind === "automatic" && (
										<p className="text-xs text-muted-foreground">
											Loja não confirmou o retorno.
										</p>
									)}
								</div>
							</div>
							<DialogClose asChild>
								<Button
									variant="ghost"
									size="icon"
									className="col-start-2 row-start-1 self-start sm:col-start-3"
									aria-label="Fechar"
									disabled={busy}
								>
									<XIcon aria-hidden="true" />
								</Button>
							</DialogClose>
							{action && (
								<div className="col-span-2 row-start-2 flex justify-end sm:col-span-1 sm:col-start-2 sm:row-start-1">
									{action}
								</div>
							)}
						</header>
					)}
				>
					<section
						aria-labelledby={`${id}-message`}
						className="grid min-w-0 gap-2 rounded-2xl bg-secondary/35 px-4 py-4 sm:px-5"
					>
						<h3 id={`${id}-message`} className="text-sm font-semibold">
							Mensagem da loja
						</h3>
						<p className="wrap-anywhere whitespace-pre-wrap text-base leading-relaxed">
							{contact.message}
						</p>
					</section>
				</StoreDecision>
				<RequestActivity
					contact={contact}
					events={events}
					title="Histórico do contato"
					showLatest={false}
				>
					<dl className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 px-1">
						<div className="min-w-0">
							<dt className="text-xs text-muted-foreground">Contato da loja</dt>
							<dd className="flex min-h-11 items-center wrap-anywhere text-sm font-medium">
								{contact.contactName || "Equipe da loja"}
							</dd>
						</div>
						<div className="shrink-0">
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
					</dl>
					{datesWithoutEvents.length > 0 && (
						<dl className="grid gap-2 px-1 text-xs">
							{datesWithoutEvents.map(({ label, at }) => (
								<div
									key={label}
									className="flex flex-wrap justify-between gap-x-3"
								>
									<dt className="text-muted-foreground">{label}</dt>
									<dd>
										<time dateTime={at}>{formatRequestedAt(at)}</time>
									</dd>
								</div>
							))}
						</dl>
					)}
				</RequestActivity>
			</DialogContent>
		</Dialog>
	);
}

export { RequestDetails };
