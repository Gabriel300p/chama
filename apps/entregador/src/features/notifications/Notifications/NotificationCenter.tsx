import type { Contact } from "@chama/domain";
import { BellIcon, CaretDownIcon, XIcon } from "@phosphor-icons/react";
import { useMemo, useRef, useState } from "react";
import { Drawer } from "vaul";
import { StoreMark } from "../../../shared/StoreMark";
import { formatBrasiliaTime } from "../../../shared/time";
import type { CourierNotice } from "./model";
import { NotificationToast } from "./NotificationToast";
import type { useCourierNotifications } from "./useCourierNotifications";

export function NotificationCenter({
	contacts,
	notifications,
	open,
	onOpenChange,
	onSelect,
	busy,
	reduced,
}: {
	contacts: Contact[];
	notifications: ReturnType<typeof useCourierNotifications>;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onSelect: (id: string) => void;
	busy: boolean;
	reduced: boolean;
}) {
	const [readOpen, setReadOpen] = useState(false);
	const selection = useRef<string | null>(null);
	const navigating = useRef(false);
	const contactsById = useMemo(
		() => new Map(contacts.map((contact) => [contact.id, contact])),
		[contacts],
	);
	const unread = notifications.unread.length;
	const select = (notice: CourierNotice) => {
		if (busy) return;
		notifications.markRead(notice.id);
		selection.current = notice.contactId;
		navigating.current = true;
		setReadOpen(false);
	};
	const completeClose = () => {
		if (!selection.current) return;
		const id = selection.current;
		selection.current = null;
		onSelect(id);
	};
	const row = (notice: CourierNotice) => {
		const contact = contactsById.get(notice.contactId);
		if (!contact) return null;
		return (
			<li key={notice.id}>
				<Drawer.Close asChild>
					<button
						type="button"
						className="notice-row"
						data-contact-id={contact.id}
						disabled={busy}
						onClick={() => select(notice)}
					>
						<StoreMark storeId={contact.storeId} store={contact.store} />
						<span className="notice-copy">
							<strong>
								{notice.kind === "attention"
									? "Tempo no limite"
									: contact.store}
							</strong>
							<span>
								{notice.kind === "attention" ? `${contact.store} · ` : ""}
								Pedido {contact.reference} ·{" "}
								{notice.kind === "attention"
									? `${notice.minutes} min de espera`
									: contact.contactName || "Contato da loja"}
							</span>
							<small>
								{notice.kind === "attention"
									? "Limite atingido às "
									: "Solicitado às "}
								<time dateTime={notice.createdAt}>
									{formatBrasiliaTime(notice.createdAt)}
								</time>
								{contact.status === "attended"
									? " · Conversa confirmada"
									: " · Pediu retorno"}
							</small>
						</span>
						{notice.readAt === null && <i aria-hidden="true" />}
					</button>
				</Drawer.Close>
			</li>
		);
	};
	return (
		<>
			<output className="sr-only" aria-live="polite" aria-atomic="true">
				{!open ? notifications.announcement : ""}
			</output>
			<Drawer.Root
				open={open}
				onOpenChange={(value) => {
					if (value) {
						selection.current = null;
						navigating.current = false;
						setReadOpen(false);
					}
					onOpenChange(value);
				}}
				shouldScaleBackground={false}
				onAnimationEnd={(value) => {
					if (!value) completeClose();
				}}
			>
				<Drawer.Trigger
					className="notice-trigger notification-trigger relative grid size-12 shrink-0 place-items-center rounded-full border-0 bg-(--surface-raised) text-[#7cc9b7]"
					data-pulsing={notifications.phase === "pulsing"}
					data-pulse-id={notifications.pulseId}
					aria-label={`Notificações, ${unread} não lidas`}
				>
					<BellIcon
						className="size-5 stroke-none"
						weight="bold"
						aria-hidden="true"
					/>
					{unread > 0 && (
						<span id="notice-count" className="notification-count">
							{unread}
						</span>
					)}
				</Drawer.Trigger>
				<Drawer.Portal>
					<Drawer.Overlay className="courier-drawer-overlay" />
					<Drawer.Content
						className="courier-drawer"
						aria-describedby="notification-description"
						onCloseAutoFocus={(event) => {
							if (navigating.current) {
								event.preventDefault();
								navigating.current = false;
							}
						}}
					>
						<Drawer.Handle
							className="courier-drawer-handle"
							aria-label="Arrastar para fechar notificações"
						/>
						<div className="drawer-heading">
							<div>
								<Drawer.Title>Notificações</Drawer.Title>
								<Drawer.Description id="notification-description">
									{unread
										? `${unread} ${unread === 1 ? "aviso não lido" : "avisos não lidos"}`
										: "Você está em dia com os avisos"}
								</Drawer.Description>
							</div>
							<Drawer.Close
								className="icon-button"
								aria-label="Fechar notificações"
							>
								<XIcon size={20} />
							</Drawer.Close>
						</div>
						<output className="sr-only" aria-live="polite" aria-atomic="true">
							{open ? notifications.announcement : ""}
						</output>
						<div className="notice-scroll">
							<section className="notice-group" aria-labelledby="unread-title">
								<h3 id="unread-title">
									Não lidas <span>{unread}</span>
								</h3>
								{unread ? (
									<ul className="notice-list">
										{notifications.unread.map(row)}
									</ul>
								) : (
									<p className="notice-empty">Nenhum aviso novo por aqui.</p>
								)}
							</section>
							{notifications.read.length > 0 && (
								<section
									className="notice-group notice-read"
									aria-labelledby="read-title"
								>
									<div className="notice-read-heading">
										<h3 id="read-title">
											Lidas <span>{notifications.read.length}</span>
										</h3>
										<button
											type="button"
											className="list-toggle"
											aria-expanded={readOpen}
											aria-controls="read-notifications"
											aria-label={`${readOpen ? "Recolher" : "Expandir"} notificações lidas`}
											onClick={() => setReadOpen((value) => !value)}
										>
											<CaretDownIcon weight="bold" aria-hidden="true" />
										</button>
									</div>
									<div
										id="read-notifications"
										className="pending-accordion"
										data-open={readOpen}
										inert={!readOpen}
										aria-hidden={!readOpen}
									>
										<div className="pending-accordion-content">
											<ul className="notice-list">
												{readOpen && notifications.read.map(row)}
											</ul>
										</div>
									</div>
								</section>
							)}
						</div>
					</Drawer.Content>
				</Drawer.Portal>
			</Drawer.Root>
			<NotificationToast
				batch={notifications.current}
				phase={notifications.phase}
				reduced={reduced}
				entered={notifications.entered}
				exited={notifications.exited}
			/>
		</>
	);
}
