import { useContactRuntime } from "@chama/data";
import { type Contact, minutesWaiting, type Participant } from "@chama/domain";
import { CardDeckCarousel } from "@chama/ui";
import { XIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { type ReactNode, useMemo, useRef, useState } from "react";
import { useMotionPreference } from "../../../shared/useMotionPreference";
import type { useCourierNotifications } from "../../notifications/index";
import { NotificationCenter } from "../../notifications/index";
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
	confirmDisabled = false,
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
	confirmDisabled?: boolean;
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
	const showingHistory =
		selected && selected.status !== "pending" && !busy && !completedId;
	useHeroRecession({ mainRef, heroRef, queueRef, backRef, reduced });

	return (
		<div
			className={
				'courier-workspace [&_.empty-card]:pt-[clamp(44px,_7vh,_76px)] [&_.empty-card]:px-6 [&_.empty-card]:pb-[clamp(52px,_8vh,_88px)] [&_.empty-card]:min-h-105 [&_.empty-card_img]:mt-0 [&_.empty-card_img]:mx-auto [&_.empty-card_img]:mb-5 [&_.empty-card_img[hidden]]:hidden [&[data-has-pending="false"]_.queue-section]:min-h-0 [&[data-has-pending="false"]_.queue-section]:pb-12'
			}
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
			{(selected || !recovery) && recoveryNotice}
			<main id="content" ref={mainRef}>
				<div id="contact-start" />
				<AnimatePresence mode="wait" initial={false}>
					{selected ? (
						<motion.div
							key="deck"
							className={
								"workspace-deck-stage sticky top-[calc(16px_+_env(safe-area-inset-top))] z-1 [&_>_:where(.hero-stage)]:relative [&_>_:where(.hero-stage)]:top-auto"
							}
							initial={{ opacity: 0, y: reduced ? 0 : 8 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: reduced ? 0 : -6 }}
							transition={{ duration: reduced ? 0 : 0.18 }}
						>
							<div
								className={
									"hero-stage sticky top-[calc(16px_+_env(safe-area-inset-top))] z-1 pt-10 px-4 pb-0 transform-[translateY(calc(var(--recede,_0)_*_-18px))_scale(calc(1_-_var(--recede,_0)_*_0.055))] origin-[50%_0] opacity-[calc(1_-_var(--recede,_0)_*_0.66)] motion-reduce:transform-none motion-reduce:opacity-100"
								}
								ref={heroRef}
							>
								<CardDeckCarousel
									className={
										'courier-contact-deck [&.cd-root]:p-0 [&.cd-root]:gap-4 [&.cd-root]:overflow-visible [&.cd-root]:justify-start [&_.cd-deck]:w-full [&_.cd-card]:rounded-[32px] [&_.cd-card]:bg-(--surface) [&_.cd-card]:shadow-none [&_.cd-card]:overflow-visible [&_.cd-card:not([data-top="1"])]:pointer-events-none [&_.cd-card:not([data-top="1"])]:max-h-full [&_.cd-card:not([data-top="1"])]:overflow-hidden [&_.cd-meta]:max-w-none [&_.cd-meta]:gap-2 [&_.cd-meta]:py-0 [&_.cd-meta]:px-1.5 [&_.cd-count]:mr-auto [&_.cd-count]:-order-1 [&_.cd-count]:font-[650] [&_.cd-count]:text-size-xs [&_.cd-count]:leading-[normal] [&_.cd-count]:font-[family-name:Manrope,_sans-serif] [&_.cd-count]:tracking-[0.5px] [&_.cd-btn]:bg-[#ffffff04] [&_.cd-btn]:border-[#ffffff1b] [&_.cd-btn_svg]:w-4.5 [&_.cd-btn_svg]:h-4.5'
									}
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
										showingHistory
											? "Carrossel de contatos recentes"
											: "Contatos pendentes"
									}
									navigationEnd={
										showingHistory && (
											<>
												<span
													aria-hidden="true"
													className="mx-1 h-6 w-px shrink-0 bg-(--line)"
												/>
												<button
													type="button"
													className="grid size-11 shrink-0 place-items-center rounded-full border border-(--line) bg-[#ffffff04] hover:bg-(--surface-raised) disabled:opacity-30"
													aria-label="Fechar carrossel de contatos recentes"
													disabled={open}
													onClick={() => closeHistory(true)}
												>
													<XIcon
														className="size-4.5 stroke-none"
														aria-hidden="true"
													/>
												</button>
											</>
										)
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
											confirmDisabled={confirmDisabled}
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
					className={
						'queue-section mt-3 relative z-2 py-0 px-5.5 bg-(--bg) rounded-[28px_28px_0_0] min-h-[calc(100dvh_-_64px)] [&_.contact-list]:list-none [&_.contact-list]:p-0 [&_.contact-list]:m-0 [&_.queue-row]:rounded-none [&_.queue-row]:shadow-none [&_.queue-row]:text-(--text) [&_.history-section]:p-0 [&_.pending-contact-list]:grid [&_.pending-contact-list]:gap-1 [&_.pending-contact-list]:pt-1 [&_.conversation-item]:relative [&_.conversation-item]:px-[0_12px] [&_.conversation-item]:rounded-none [&_.conversation-item]:bg-transparent [&_.conversation-item]:border-b-(--line) [&_.conversation-item]:shadow-[0_0_0_transparent] [&_.conversation-item[aria-current="true"]]:ps-3 [&_.conversation-item[aria-current="true"]]:rounded-[18px] [&_.conversation-item[aria-current="true"]]:bg-(--surface-raised) [&_.conversation-item[aria-current="true"]]:border-b-transparent [&_.conversation-item[aria-current="true"]]:shadow-[0_8px_20px_-10px_#000b] [&_.conversation-item[aria-current="true"]]:z-1 motion-reduce:[&_.conversation-item]:duration-80'
					}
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
							<ul
								className={
									"contact-list pending-contact-list [&_>_li]:relative [&_>_li]:min-w-0"
								}
							>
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
						title="Recentes"
						caption="Retornos informados e encerrados · Mais recentes primeiro"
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
							<p
								className={
									"queue-empty py-4 px-0 text-size-label text-(--muted)"
								}
							>
								Seus retornos informados e contatos encerrados aparecerão aqui.
							</p>
						)}
					</ConversationSection>
				</section>
			</main>
			<button
				type="button"
				id="back-contact"
				ref={backRef}
				className={
					"back-contact fixed bottom-[calc(20px_+_env(safe-area-inset-bottom))] left-[50%] transform-[translateX(-50%)] z-15 border border-solid border-[#ffffff25] bg-[#242322de] backdrop-blur-[18px] shadow-[0_8px_30px_#0006,_inset_0_1px_#ffffff12] rounded-[28px] py-3.25 px-5.25 items-center justify-center gap-2 whitespace-nowrap text-size-xs text-[#e8e3dc] [&:not([hidden])]:flex [&_svg]:w-4.25 [&_svg]:h-4.25 min-600:max-w-87.5 [&_svg]:stroke-[none]"
				}
				hidden
				onClick={() => returnToContact({ focus: true })}
			>
				⌃ Voltar ao contato
			</button>
		</div>
	);
}
export { Workspace };
