import { useContactRuntime } from "@chama/data";
import { type Contact, minutesWaiting, type Participant } from "@chama/domain";
import { CardDeckCarousel } from "@chama/ui";
import { CheckIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import emptyArt from "../assets/empty-3d.png";
import { ContactFocus } from "../ContactFocus";
import { ConversationSection } from "../ConversationSection";
import { InstallApp } from "../InstallApp";
import { NotificationCenter } from "../Notifications/NotificationCenter";
import { useCourierNotifications } from "../Notifications/useCourierNotifications";
import { PendingContactItem } from "../PendingContactItem";
import { PushNotifications } from "../PushNotifications";
import { initialInvitation } from "../PushNotifications/browser";
import { QrCode } from "../QrCode";
import { StoreMark } from "../StoreMark";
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
	const [selectedId, setSelectedId] = useState<string | null>(
		initialContactId ?? null,
	);
	const { service } = useContactRuntime();
	const shared = !!service.subscribe;
	const [pushOpen, setPushOpen] = useState(
		() => shared && !!initialInvitation(),
	);
	const [completedId, setCompletedId] = useState<string | null>(null);
	const [busy, setBusy] = useState(false);
	const [open, setOpen] = useState(false);
	const [pendingOpen, setPendingOpen] = useState(true);
	const [historyOpen, setHistoryOpen] = useState(true);
	const [historyLimit, setHistoryLimit] = useState(3);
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
	const pending = contacts
		.filter((c) => c.status === "pending")
		.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
	const history = contacts
		.filter((c) => c.status === "attended")
		.sort((a, b) =>
			(b.attendedAt ?? b.createdAt).localeCompare(a.attendedAt ?? a.createdAt),
		);
	const selected = contacts.find((c) => c.id === selectedId) ?? pending[0];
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
			if (!queue || !hero || !main) return;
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
		update();
		return () => {
			window.removeEventListener("scroll", onScroll);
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
				setSelectedId(next?.id ?? null);
				setCompletedId(null);
				focusTimer.current = setTimeout(
					() =>
						document
							.getElementById(next ? "contact-heading" : "empty-heading")
							?.focus({ preventScroll: true }),
					60,
				);
			},
			reduced ? 80 : 900,
		);
	}
	const deckContacts =
		selected?.status === "attended"
			? [...pending, selected].sort((a, b) =>
					a.createdAt.localeCompare(b.createdAt),
				)
			: pending;
	const selectedIndex = Math.max(
		0,
		deckContacts.findIndex((c) => c.id === selected?.id),
	);

	function row(contact: Contact) {
		const attended = contact.status === "attended";
		const active = selected?.id === contact.id;
		return (
			<li key={contact.id}>
				<button
					type="button"
					className="queue-row"
					aria-current={active ? "true" : undefined}
					data-attention={!attended && minutesWaiting(contact) >= threshold}
					disabled={busy || !!completedId}
					onClick={() => choose(contact.id, true)}
				>
					<StoreMark storeId={contact.storeId} store={contact.store} />
					<span className="row-copy">
						<strong>{contact.store}</strong>
						<span>Pedido {contact.reference}</span>
					</span>
					<span className="row-tail">
						{attended ? (
							<>
								<span
									className="history-check-badge"
									data-fresh={lastConfirmedId === contact.id}
									aria-hidden="true"
								>
									<CheckIcon className="history-check" weight="bold" />
								</span>
								<span>
									<time dateTime={contact.attendedAt ?? contact.createdAt}>
										{formatBrasiliaTime(
											contact.attendedAt ?? contact.createdAt,
										)}
									</time>
								</span>
							</>
						) : (
							<>
								<span>
									{minutesWaiting(contact)}
									<small> min</small>
								</span>
								<span className="row-state" aria-hidden="true" />
							</>
						)}
					</span>
				</button>
			</li>
		);
	}
	return (
		<div
			className="courier-workspace"
			data-attention={attention}
			data-success={!!completedId}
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
					{shared ? <QrCode key={pair.id} pair={pair} /> : <InstallApp />}
					<NotificationCenter
						onConfigure={shared ? () => setPushOpen(true) : undefined}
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
			{shared && (
				<PushNotifications open={pushOpen} onOpenChange={setPushOpen} />
			)}
			<main id="content">
				<div id="contact-start" />
				{selected ? (
					<div className="hero-stage">
						<CardDeckCarousel
							className="courier-contact-deck"
							slides={deckContacts.map((contact) => ({
								id: contact.id,
								title: `${contact.store} · Pedido ${contact.reference}`,
							}))}
							activeIndex={selectedIndex}
							onChange={(index) => {
								if (!busy && !completedId && deckContacts[index]) {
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
							ariaLabel="Contatos pendentes"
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
				) : (
					<section className="empty-card">
						<img src={emptyArt} alt="" width={240} height={240} />

						<h1 id="empty-heading" tabIndex={-1}>
							Por aqui, tudo em dia.
						</h1>
						<p>
							Nenhum contato pendente.
							<br />
							Se uma loja chamar, você vê por aqui.
						</p>
					</section>
				)}
				<section className="queue-section" aria-label="Conversas">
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
						{pending.length ? (
							<ul className="contact-list pending-contact-list">
								{pending.map((contact) => (
									<PendingContactItem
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
						) : (
							<p className="queue-empty">Nenhum retorno pendente.</p>
						)}
					</ConversationSection>
					<ConversationSection
						kind="history"
						title="Conversas recentes"
						caption="Retornos confirmados · Mais recentes primeiro"
						count={history.length}
						open={historyOpen}
						onToggle={() => {
							cancelReturn();
							setHistoryOpen((value) => !value);
						}}
					>
						{history.length ? (
							<>
								<ul className="contact-list">
									{history.slice(0, historyLimit).map(row)}
								</ul>
								{historyLimit < history.length && (
									<button
										type="button"
										className="history-more"
										onClick={() => setHistoryLimit((limit) => limit + 10)}
									>
										Ver mais conversas
									</button>
								)}
							</>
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
