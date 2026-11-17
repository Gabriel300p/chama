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
						className={
							'notice-row flex gap-3 text-left items-center py-3.75 px-0 w-full border-0 border-b border-solid border-b-[#ffffff0b] text-inherit bg-none min-h-22 [&_>_span]:flex-1 [&_>_span]:min-w-0 [&_strong]:text-size-sm [&_strong]:block [&_span_>_span]:text-size-caption [&_span_>_span]:text-[#e1c7b6] [&_span_>_span]:block [&_span_>_span]:mt-1 [&_small]:text-size-caption [&_small]:text-[#c6b6ab] [&_small]:block [&_small]:mt-1.25 [&_small]:leading-normal [&_i]:w-1.5 [&_i]:h-1.5 [&_i]:rounded-full [&_>_.store-logo]:flex-[0_0_44px] [&_>_.store-logo]:w-11 [&_>_.store-logo]:h-11 [&_.notice-copy_>_span]:text-[#d3d8d5] [&_.notice-copy_>_span]:text-size-xs [&_.notice-copy_>_span]:leading-[1.45] [&_.notice-copy_>_span]:mt-1 [&_.notice-copy_small]:text-[#aab4ae] [&_.notice-copy_small]:text-size-caption [&_.notice-copy_small]:leading-normal [&_.notice-copy_small]:mt-1.25 [&_i]:bg-[#7cc9b7] [&_i]:flex-[0_0_6px] [&[data-read="true"]]:opacity-100 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-[#7cc9b7] focus-visible:-outline-offset-2 focus-visible:rounded-[10px]'
						}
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
									: contact.status === "dismissed"
										? " · Dispensado"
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
			<output
				className={
					"sr-only absolute w-0.25 h-0.25 overflow-hidden whitespace-nowrap"
				}
				aria-live="polite"
				aria-atomic="true"
			>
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
					className={
						'notice-trigger notification-trigger relative grid size-12 shrink-0 place-items-center rounded-full border-0 bg-(--surface-raised) text-inherit [&_#notice-count]:bg-[#a7c4b5] [&_#notice-count]:text-[#134e4a] [&_#notice-count]:border-(--bg) [&[data-pulsing="true"]]:animate-[notification-pulse_450ms_ease-in-out_2]'
					}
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
					<Drawer.Overlay
						className={
							"courier-drawer-overlay fixed inset-0 z-30 backdrop-blur-[4px] bg-[#000c]"
						}
					/>
					<Drawer.Content
						className={
							"courier-drawer fixed z-31 bottom-0 left-[50%] w-full max-w-120 max-h-[88dvh] flex flex-col pt-3 px-5.5 pb-[calc(24px_+_env(safe-area-inset-bottom))] [&_h2]:font-[family-name:Manrope,_system-ui,_sans-serif] [&_svg]:stroke-[none] [&_.store-logo]:w-11 [&_.store-logo]:h-11 [&_.store-logo_svg]:stroke-current motion-reduce:duration-80 bg-(--surface) text-(--text) font-[family-name:var(--font-body)] shadow-[0_-16px_64px_#0008] rounded-[28px_28px_0_0] [&_.drawer-heading_h2]:font-[family-name:var(--font-display)] [&_.drawer-heading_h2]:text-size-[25px] [&_.drawer-heading_h2]:font-[650] [&_.drawer-heading_p]:text-[#aaafac]"
						}
						aria-describedby="notification-description"
						onCloseAutoFocus={(event) => {
							if (navigating.current) {
								event.preventDefault();
								navigating.current = false;
							}
						}}
					>
						<Drawer.Handle
							className={
								"courier-drawer-handle w-10.5 h-1.25 shrink-0 mt-0 mx-auto mb-5.5 bg-[#606b65]"
							}
							aria-label="Arrastar para fechar notificações"
						/>
						<div
							className={
								"drawer-heading flex shrink-0 items-center justify-between mb-6 [&_h2]:font-[family-name:ChamaBricolage,_sans-serif] [&_h2]:text-size-[27px] [&_h2]:font-semibold [&_p]:text-size-xs [&_p]:text-[#c1b5ac] [&_p]:mt-1.25"
							}
						>
							<div>
								<Drawer.Title>Notificações</Drawer.Title>
								<Drawer.Description id="notification-description">
									{unread
										? `${unread} ${unread === 1 ? "aviso não lido" : "avisos não lidos"}`
										: "Você está em dia com os avisos"}
								</Drawer.Description>
							</div>
							<Drawer.Close
								className={
									"icon-button grid place-items-center w-11 h-11 border border-solid border-[#ffffff20] rounded-full bg-[#ffffff05] text-(--text)"
								}
								aria-label="Fechar notificações"
							>
								<XIcon size={20} />
							</Drawer.Close>
						</div>
						<output
							className={
								"sr-only absolute w-0.25 h-0.25 overflow-hidden whitespace-nowrap"
							}
							aria-live="polite"
							aria-atomic="true"
						>
							{open ? notifications.announcement : ""}
						</output>
						<div
							className={
								"notice-scroll min-h-0 overflow-auto overscroll-contain pt-0 px-0.5 pb-0.5"
							}
						>
							<section
								className={
									"notice-group [&_+_.notice-group]:mt-6.5 [&_h3]:flex [&_h3]:items-baseline [&_h3]:gap-2 [&_h3]:font-[650] [&_h3]:text-size-base [&_h3]:leading-[1.4] [&_h3]:font-[family-name:var(--font-display)] [&_h3]:text-(--text) [&_h3]:mt-0 [&_h3]:mx-0 [&_h3]:mb-2 [&_h3_>_span]:text-[#aab4ae] [&_h3_>_span]:font-medium [&_h3_>_span]:text-size-caption [&_h3_>_span]:leading-none [&_h3_>_span]:font-[family-name:var(--font-body)] [&_.notice-row]:min-h-23.5 [&_.notice-row]:border-b-[#ffffff0c] [&_.notice-row]:py-4 [&_.notice-row]:px-0 [&_.notice-row]:gap-3"
								}
								aria-labelledby="unread-title"
							>
								<h3
									className="themed:font-brand-heading themed:font-display"
									id="unread-title"
								>
									Não lidas <span>{unread}</span>
								</h3>
								{unread ? (
									<ul className={"notice-list list-none m-0 p-0"}>
										{notifications.unread.map(row)}
									</ul>
								) : (
									<p
										className={
											"notice-empty text-[#aab4ae] text-size-label leading-[1.6] py-4 px-0"
										}
									>
										Nenhum aviso novo por aqui.
									</p>
								)}
							</section>
							{notifications.read.length > 0 && (
								<section
									className={
										"notice-group notice-read [&_+_.notice-group]:mt-6.5 [&_h3]:flex [&_h3]:items-baseline [&_h3]:gap-2 [&_h3]:font-[650] [&_h3]:text-size-base [&_h3]:leading-[1.4] [&_h3]:font-[family-name:var(--font-display)] [&_h3]:text-(--text) [&_h3]:mt-0 [&_h3]:mx-0 [&_h3]:mb-2 [&_h3_>_span]:text-[#aab4ae] [&_h3_>_span]:font-medium [&_h3_>_span]:text-size-caption [&_h3_>_span]:leading-none [&_h3_>_span]:font-[family-name:var(--font-body)] [&_.notice-row]:min-h-23.5 [&_.notice-row]:border-b-[#ffffff0c] [&_.notice-row]:py-4 [&_.notice-row]:px-0 [&_.notice-row]:gap-3"
									}
									aria-labelledby="read-title"
								>
									<div
										className={
											"notice-read-heading flex items-center justify-between gap-3 [&_h3]:m-0"
										}
									>
										<h3
											className="themed:font-brand-heading themed:font-display"
											id="read-title"
										>
											Lidas <span>{notifications.read.length}</span>
										</h3>
										<button
											type="button"
											className={
												'list-toggle flex items-center justify-center gap-1.5 shrink-0 min-w-11 h-11 border-0 rounded-xl p-0 bg-transparent text-[#d0cbc5] text-size-caption font-medium [&_svg]:w-4.5 [&_svg]:h-4.5 [&_svg]:transition-[transform] [&_svg]:duration-320 [&_svg]:ease-[cubic-bezier(0.22,_1,_0.36,_1)] [&[aria-expanded="true"]_svg]:transform-[rotate(180deg)] motion-reduce:[&_svg]:duration-80'
											}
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
										className={
											'pending-accordion grid grid-rows-[0fr] opacity-0 [&[data-open="true"]]:grid-rows-[1fr] [&[data-open="true"]]:opacity-100 motion-reduce:duration-80'
										}
										data-open={readOpen}
										inert={!readOpen}
										aria-hidden={!readOpen}
									>
										<div
											className={
												"pending-accordion-content min-h-0 overflow-hidden"
											}
										>
											<ul className={"notice-list list-none m-0 p-0"}>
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
