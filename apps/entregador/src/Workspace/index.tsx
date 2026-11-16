import { useContactRuntime } from "@chama/data";
import { type Contact, minutesWaiting, type Participant } from "@chama/domain";
import { CardDeckCarousel } from "@chama/ui";
import { AnimatePresence, motion } from "framer-motion";
import {
	useEffect,
	useMemo,
	useRef,
	useState,
	useSyncExternalStore,
} from "react";
import { ContactFocus } from "../ContactFocus";
import { ConversationHistory } from "../ConversationHistory";
import { ConversationItem } from "../ConversationItem";
import { ConversationSection } from "../ConversationSection";
import { EmptyState } from "../EmptyState";
import { NotificationCenter } from "../Notifications/NotificationCenter";
import { useCourierNotifications } from "../Notifications/useCourierNotifications";
import { PushNotifications } from "../PushNotifications";
import { QrCode } from "../QrCode";
import { formatBrasiliaTime } from "../time";
import { useContactReturn } from "./useContactReturn";

const motionPreference = "(prefers-reduced-motion: reduce)";
function subscribeMotionPreference(change: () => void) {
	const query = window.matchMedia(motionPreference);
	query.addEventListener("change", change);
	return () => query.removeEventListener("change", change);
}
function motionIsReduced() {
	return window.matchMedia(motionPreference).matches;
}
function motionOnServer() {
	return false;
}

function Workspace({
	contacts,
	pair,
	threshold,
	initialContactId,
}: {
	contacts: Contact[];
	pair: Participant;
	threshold: number;
	initialContactId?: string;
}) {
	const [selectedId, setSelectedId] = useState<string | null | undefined>(
		initialContactId,
	);
	const selection = useRef(selectedId);
	selection.current = selectedId;
	const { service } = useContactRuntime();
	const shared = !!service.subscribe;

	const [completedId, setCompletedId] = useState<string | null>(null);
	const [busy, setBusy] = useState(false);
	const [open, setOpen] = useState(false);
	const [pendingOpen, setPendingOpen] = useState(true);
	const [historyOpen, setHistoryOpen] = useState(true);
	const [lastConfirmedId, setLastConfirmedId] = useState<string | null>(null);
	const [tick, setTick] = useState(0);
	const successTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
	const focusTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
	const latest = useRef(contacts);
	latest.current = contacts;
	const reduced = useSyncExternalStore(
		subscribeMotionPreference,
		motionIsReduced,
		motionOnServer,
	);
	const { returnToContact, cancelReturn } = useContactReturn(Boolean(reduced));
	const pending = useMemo(
		() =>
			contacts
				.filter((c) => c.status === "pending")
				.sort((a, b) => a.createdAt.localeCompare(b.createdAt)),
		[contacts],
	);
	const history = useMemo(
		() =>
			contacts
				.filter((c) => c.status === "attended")
				.sort((a, b) =>
					(b.attendedAt ?? b.createdAt).localeCompare(
						a.attendedAt ?? a.createdAt,
					),
				),
		[contacts],
	);
	const selected =
		selectedId === null
			? undefined
			: (contacts.find((c) => c.id === selectedId) ?? pending[0]);
	const attention = pending.some((c) => minutesWaiting(c) >= threshold);
	const notifications = useCourierNotifications(contacts, threshold, tick);
	const hour = Number(formatBrasiliaTime(new Date().toISOString()).slice(0, 2));
	const greeting =
		hour >= 5 && hour < 12
			? "Bom dia"
			: hour < 18 && hour >= 12
				? "Boa tarde"
				: "Boa noite";
	const greetingEmoji =
		greeting === "Bom dia" ? "🌅" : greeting === "Boa tarde" ? "☀️" : "🌙";
	useEffect(() => {
		let frame = 0;
		function update() {
			frame = 0;
			const queue = document.querySelector<HTMLElement>(".queue-section");
			const hero = document.querySelector<HTMLElement>(".hero-stage");
			const main = document.getElementById("content");
			if (!main) return;
			if (!queue || !hero) {
				main.style.setProperty("--recede", "0");
				const back = document.getElementById("back-contact");
				if (back) back.hidden = true;
				return;
			}
			const distance = Math.max(
				1,
				queue.getBoundingClientRect().top + window.scrollY - 24,
			);
			const progress = Math.max(0, Math.min(1, window.scrollY / distance));
			main.style.setProperty("--recede", reduced ? "0" : String(progress));
			hero.inert = progress > 0.85;
			const back = document.getElementById("back-contact");
			if (back) back.hidden = progress < 0.35;
		}
		function onScroll() {
			if (!frame) frame = requestAnimationFrame(update);
		}
		window.addEventListener("scroll", onScroll, { passive: true });
		const observer = new ResizeObserver(onScroll);
		const main = document.getElementById("content");
		if (main) observer.observe(main);
		update();
		return () => {
			window.removeEventListener("scroll", onScroll);
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	}, [reduced]);

	useEffect(() => {
		const timer = setInterval(() => setTick((n) => n + 1), 15000);
		return () => clearInterval(timer);
	}, []);
	useEffect(
		() => () => {
			if (successTimer.current) clearTimeout(successTimer.current);
			if (focusTimer.current) clearTimeout(focusTimer.current);
		},
		[],
	);
	function choose(id: string, focus = false, delay = 0) {
		if (busy || completedId) return;
		if (focusTimer.current) clearTimeout(focusTimer.current);
		setSelectedId(id);
		returnToContact({ delay, focus });
	}

	function chooseHistory(id: string, keyboard: boolean) {
		if (busy || completedId) return;
		if (selected?.id !== id) {
			choose(id, keyboard, keyboard ? 0 : 160);
			return;
		}
		cancelReturn();
		if (focusTimer.current) clearTimeout(focusTimer.current);
		selection.current = null;
		setSelectedId(null);
		returnToContact({ focus: keyboard, headingId: "empty-heading" });
	}

	function complete(id: string) {
		cancelReturn();
		setLastConfirmedId(id);
		setSelectedId(id);
		setCompletedId(id);
		successTimer.current = setTimeout(
			() => {
				const next = latest.current
					.filter((c) => c.status === "pending" && c.id !== id)
					.sort((a, b) => a.createdAt.localeCompare(b.createdAt))[0];
				setSelectedId(next?.id);
				setCompletedId(null);
				focusTimer.current = setTimeout(
					() =>
						document
							.getElementById(next ? "contact-heading" : "empty-heading")
							?.focus({ preventScroll: true }),
					reduced ? 60 : 240,
				);
			},
			reduced ? 80 : 900,
		);
	}
	const deckContacts =
		selected?.status === "attended" && !busy && !completedId
			? history
			: selected?.status === "attended"
				? [...pending, selected].sort((a, b) =>
						a.createdAt.localeCompare(b.createdAt),
					)
				: pending;
	const selectedIndex = Math.max(
		0,
		deckContacts.findIndex((c) => c.id === selected?.id),
	);

	return (
		<div
			className="courier-workspace"
			data-attention={attention}
			data-success={!!completedId}
			data-has-pending={pending.length > 0}
		>
			<header className="app-header">
				<div className="user-menu">
					<span className="user-name">
						{greeting}, <strong>{pair.courier.split(" ")[0]}</strong>
						<span className="greeting-emoji" aria-hidden="true">
							{greetingEmoji}
						</span>
					</span>
				</div>
				<div className="courier-header-actions">
					{shared && <QrCode key={pair.id} pair={pair} />}
					<NotificationCenter
						contacts={contacts}
						notifications={notifications}
						open={open}
						onOpenChange={setOpen}
						busy={busy || !!completedId}
						reduced={reduced}
						onSelect={(id) => choose(id, true)}
					/>
				</div>
			</header>
			{shared && <PushNotifications pair={pair} />}
			<main id="content">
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
							<div className="hero-stage">
								<CardDeckCarousel
									className="courier-contact-deck"
									slides={deckContacts.map((contact) => ({
										id: contact.id,
										title: `${contact.store} · Pedido ${contact.reference}`,
									}))}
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
									disabled={open || busy || !!completedId}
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
											disabled={!active || open || busy || !!completedId}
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
						<EmptyState
							key="empty"
							reduced={reduced}
							hasPending={pending.length > 0}
						/>
					)}
				</AnimatePresence>
				<section className="queue-section" aria-label="Conversas">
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
