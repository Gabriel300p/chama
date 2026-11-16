import type { Contact } from "@chama/domain";
import {
	BellIcon,
	BellRingingIcon,
	CaretDownIcon,
	XIcon,
} from "@phosphor-icons/react";
import { useRef, useState } from "react";
import { Drawer } from "vaul";
import { StoreMark } from "../StoreMark";
import { formatBrasiliaTime } from "../time";
import type { ArrivalNotice } from "./model";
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
	onConfigure,
}: {
	contacts: Contact[];
	notifications: ReturnType<typeof useCourierNotifications>;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onSelect: (id: string) => void;
	busy: boolean;
	reduced: boolean;
	onConfigure?: () => void;
}) {
	const [readOpen, setReadOpen] = useState(false);
	const configuring = useRef(false);
	const selection = useRef<string | null>(null);
	const navigating = useRef(false);
	const unread = notifications.unread.length;
	const select = (notice: ArrivalNotice) => {
		if (busy) return;
		notifications.markRead(notice.id);
		selection.current = notice.contactId;
		navigating.current = true;
		setReadOpen(false);
	};
	const completeClose = () => {
		if (configuring.current) {
			configuring.current = false;
			onConfigure?.();
			return;
		}
		if (!selection.current) return;
		const id = selection.current;
		selection.current = null;
		onSelect(id);
	};
	const row = (notice: ArrivalNotice) => {
		const contact = contacts.find((item) => item.id === notice.contactId);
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
							<strong>{contact.store}</strong>
							<span>
								Pedido {contact.reference} ·{" "}
								{contact.contactName || "Contato da loja"}
							</span>
							<small>
								Solicitado às{" "}
								<time dateTime={contact.createdAt}>
									{formatBrasiliaTime(contact.createdAt)}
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
					className="notice-trigger notification-trigger"
					data-pulsing={notifications.phase === "pulsing"}
					data-pulse-id={notifications.pulseId}
					aria-label={`Notificações, ${unread} não lidas`}
				>
					<BellIcon size={22} weight="bold" aria-hidden="true" />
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
							{onConfigure && (
								<Drawer.Close asChild>
									<button
										type="button"
										className="push-settings-link"
										onClick={() => {
											configuring.current = true;
										}}
									>
										<BellRingingIcon weight="bold" aria-hidden="true" />
										<span>
											Avisos no celular<small>Receba mesmo fora do app</small>
										</span>
									</button>
								</Drawer.Close>
							)}
							<section className="notice-group" aria-labelledby="unread-title">
								<h3 id="unread-title">
									Não lidas <span>{unread}</span>
								</h3>
								{unread ? (
									<ul className="notice-list">
										{notifications.unread.map(row)}
									</ul>
								) : (
									<p className="notice-empty">Nenhum contato novo por aqui.</p>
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
												{notifications.read.map(row)}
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
