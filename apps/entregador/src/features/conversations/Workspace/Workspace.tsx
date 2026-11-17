import { useContactRuntime } from "@chama/data";
import { type Contact, minutesWaiting, type Participant } from "@chama/domain";
import { CardDeckCarousel } from "@chama/ui";
import { XIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { type ReactNode, useMemo, useRef, useState } from "react";
import { useMotionPreference } from "../../../shared/useMotionPreference";
import { NotificationCenter } from "../../notifications/Notifications/NotificationCenter";
import type { useCourierNotifications } from "../../notifications/Notifications/useCourierNotifications";
import { ContactFocus } from "../ContactFocus/ContactFocus";
import { ConversationHistory } from "../ConversationHistory/ConversationHistory";
import { ConversationItem } from "../ConversationItem";
import { ConversationSection } from "../ConversationSection";
import { EmptyState } from "../EmptyState/EmptyState";
import { CourierHeader } from "./CourierHeader";
import { indexConversations } from "./conversations";
import { useConversationSelection } from "./useConversationSelection";
import { useHeroRecession } from "./useHeroRecession";

function Workspace({
	contacts,
	pair,
	threshold,
	initialContactId,
	onSelectionChange,
	notifications,
	recovery,
	recoveryNotice,
	unavailable = false,
}: {
	contacts: Contact[];
	pair: Participant;
	threshold: number;
	initialContactId?: string | null;
	onSelectionChange: (id: string | null | undefined) => void;
	notifications: ReturnType<typeof useCourierNotifications>;
	recovery?: ReactNode;
	recoveryNotice?: ReactNode;
	unavailable?: boolean;
}) {
	const { service } = useContactRuntime();
	const shared = !!service.subscribe;
	const [open, setOpen] = useState(false);
	const [pendingOpen, setPendingOpen] = useState(true);
	const [historyOpen, setHistoryOpen] = useState(true);
	const reduced = useMotionPreference();
	const mainRef = useRef<HTMLDivElement>(null);
	const heroRef = useRef<HTMLDivElement>(null);
	const queueRef = useRef<HTMLElement>(null);
	const backRef = useRef<HTMLButtonElement>(null);

	const { pending, history, byId } = useMemo(
		() => indexConversations(contacts),
		[contacts],
	);
	const controller = useConversationSelection({
		contacts,
		pending,
		history,
		byId,
		initialContactId,
		onSelectionChange,
		reduced,
		scope: mainRef,
		hero: heroRef,
	});
	const {
		selected,
		selection,
		completedId,
		busy,
		setBusy,
		lastConfirmedId,
		deckContacts,
		selectedIndex,
		choose,
		chooseHistory,
		closeHistory,
		emptyHeadingRef,
		complete,
		cancelReturn,
		returnToContact,
		setSelectedId,
	} = controller;
	const slides = useMemo(
		() =>
			deckContacts.map((contact) => ({
				id: contact.id,
				title: `${contact.store} · Pedido ${contact.reference}`,
			})),
		[deckContacts],
	);
	const attention = pending.some((c) => minutesWaiting(c) >= threshold);
	useHeroRecession({ mainRef, heroRef, queueRef, backRef, reduced });

	return (
		<div
			className="courier-workspace"
			data-attention={attention}
			data-success={!!completedId}
			data-has-pending={pending.length > 0}
		>
			<CourierHeader pair={pair} shared={shared}>
				<NotificationCenter
					contacts={contacts}
					notifications={notifications}
					open={open}
					onOpenChange={setOpen}
					busy={busy || !!completedId}
					reduced={reduced}
					onSelect={(id) => choose(id, true)}
				/>
			</CourierHeader>
			{selected && recoveryNotice}
			<main id="content" ref={mainRef}>
				<div id="contact-start" />
				<AnimatePresence mode="wait" initial={false}>
					{selected ? (
						<motion.div
							key="deck"
							className="workspace-deck-stage"
							initial={{ opacity: 0, y: reduced ? 0 : 8 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: reduced ? 0 : -6 }}
							transition={{ duration: reduced ? 0 : 0.18 }}
						>
							<div className="hero-stage" ref={heroRef}>
								{selected.status === "attended" && !busy && !completedId && (
									<div className="history-deck-toolbar">
										<button
											type="button"
											className="history-deck-close"
											aria-label="Fechar carrossel de conversas anteriores"
											disabled={open}
											onClick={() => closeHistory(true)}
										>
											<span>Fechar</span>
											<XIcon size={16} weight="bold" aria-hidden="true" />
										</button>
									</div>
								)}
								<CardDeckCarousel
									className="courier-contact-deck"
									slides={slides}
									activeIndex={selectedIndex}
									onChange={(index) => {
										if (
											selection.current !== null &&
											!busy &&
											!completedId &&
											deckContacts[index]
										) {
											cancelReturn();
											setSelectedId(deckContacts[index].id);
										}
									}}
									disabled={unavailable || open || busy || !!completedId}
									height="auto"
									cardWidth="100%"
									autoHeight
									scatter={6}
									autoplay={0}
									showCaption={false}
									background="transparent"
									ink="#f2f1ef"
									ariaLabel={
										selected?.status === "attended" && !busy && !completedId
											? "Carrossel de conversas anteriores"
											: "Contatos pendentes"
									}
									renderSlide={(_slide, index, active) => (
										<ContactFocus
											contact={deckContacts[index]}
											threshold={threshold}
											completed={completedId === deckContacts[index].id}
											confirming={busy && active}
											disabled={
												unavailable || !active || open || busy || !!completedId
											}
											active={active}
											onBusy={(value) => {
												if (value) {
													cancelReturn();
													setSelectedId(deckContacts[index].id);
												}
												setBusy(value);
											}}
											onComplete={() => complete(deckContacts[index].id)}
										/>
									)}
								/>
							</div>
						</motion.div>
					) : (
						(recovery ?? (
							<EmptyState
								key="empty"
								headingRef={emptyHeadingRef}
								reduced={reduced}
								hasPending={pending.length > 0}
							/>
						))
					)}
				</AnimatePresence>
				<section
					ref={queueRef}
					className="queue-section"
					aria-label="Conversas"
				>
					{pending.length > 0 && (
						<ConversationSection
							kind="pending"
							title="Conversas pendentes"
							caption="Aguardando retorno · Mais antigos primeiro"
							count={pending.length}
							open={pendingOpen}
							onToggle={() => {
								cancelReturn();
								setPendingOpen((value) => !value);
							}}
						>
							<ul className="contact-list pending-contact-list">
								{pending.map((contact) => (
									<ConversationItem
										key={contact.id}
										contact={contact}
										active={selected?.id === contact.id}
										disabled={busy || !!completedId}
										threshold={threshold}
										reduced={Boolean(reduced)}
										onChoose={(id, keyboard) =>
											choose(id, keyboard, keyboard ? 0 : 160)
										}
									/>
								))}
							</ul>
						</ConversationSection>
					)}
					<ConversationSection
						kind="history"
						title="Conversas anteriores"
						caption="Retornos confirmados · Mais recentes primeiro"
						count={history.length}
						open={historyOpen}
						onToggle={() => {
							cancelReturn();
							setHistoryOpen((value) => !value);
						}}
					>
						{history.length ? (
							<ConversationHistory
								contacts={history}
								selectedId={selected?.id}
								disabled={busy || !!completedId}
								threshold={threshold}
								reduced={reduced}
								freshId={lastConfirmedId}
								open={historyOpen}
								onChoose={chooseHistory}
							/>
						) : (
							<p className="queue-empty">
								Suas conversas confirmadas aparecerão aqui.
							</p>
						)}
					</ConversationSection>
				</section>
			</main>
			<button
				type="button"
				id="back-contact"
				ref={backRef}
				className="back-contact"
				hidden
				onClick={() => returnToContact({ focus: true })}
			>
				⌃ Voltar ao contato
			</button>
		</div>
	);
}
export { Workspace };
