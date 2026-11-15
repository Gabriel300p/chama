import { type Contact, minutesWaiting } from "@chama/domain";
import { Button, Feedback } from "@chama/ui";
import {
	ArrowUpRightIcon,
	CaretDownIcon,
	CaretUpIcon,
} from "@phosphor-icons/react";
import { Dialog } from "radix-ui";
import { useState } from "react";
import { Drawer } from "vaul";

function ContactSheet({
	contacts,
	selectedId,
	choose,
}: {
	contacts: Contact[];
	selectedId?: string;
	choose: (id: string) => void;
}) {
	const [snap, setSnap] = useState<number | string | null>("210px");
	const [filter, setFilter] = useState<"pending" | "attended">("pending");
	const [limit, setLimit] = useState(20);
	const expanded = snap === 0.92;
	const pending = contacts.filter((c) => c.status === "pending").length;
	const visible = contacts
		.filter((c) => c.status === filter)
		.sort((a, b) =>
			filter === "pending"
				? a.createdAt.localeCompare(b.createdAt)
				: b.createdAt.localeCompare(a.createdAt),
		);
	const toggle = () => setSnap(expanded ? "210px" : 0.92);
	return (
		<Drawer.Root
			open
			modal={false}
			dismissible={false}
			snapPoints={["210px", 0.92]}
			activeSnapPoint={snap}
			setActiveSnapPoint={setSnap}
			noBodyStyles
		>
			{/* Vaul 1.1.2 does not forward modal to its Dialog.Root.
                This inner context keeps the persistent panel nonmodal for keyboard and AT. */}
			<Dialog.Root open modal={false}>
				<Drawer.Portal>
					<Drawer.Content
						className="contact-sheet"
						data-expanded={expanded}
						aria-describedby="sheet-description"
						onOpenAutoFocus={(e) => e.preventDefault()}
						onCloseAutoFocus={(e) => e.preventDefault()}
					>
						<Drawer.Handle
							className="sheet-handle"
							aria-label="Arrastar lista de contatos"
						/>
						<header className="sheet-heading">
							<div>
								<Drawer.Title>Seus contatos</Drawer.Title>
								<Drawer.Description id="sheet-description" className="sr-only">
									Pendentes e conversas confirmadas. Expanda a lista por gesto
									ou botão.
								</Drawer.Description>
							</div>
							<Button
								variant="ghost"
								size="icon"
								aria-label={expanded ? "Recolher lista" : "Expandir lista"}
								onClick={toggle}
								aria-expanded={expanded}
							>
								{expanded ? (
									<CaretDownIcon size={21} />
								) : (
									<CaretUpIcon size={21} />
								)}
							</Button>
						</header>
						<fieldset className="sheet-tabs" aria-label="Situação dos contatos">
							<button
								type="button"
								aria-pressed={filter === "pending"}
								onClick={() => {
									setFilter("pending");
									setLimit(20);
								}}
							>
								Aguardando <span>{pending}</span>
							</button>
							<button
								type="button"
								aria-pressed={filter === "attended"}
								onClick={() => {
									setFilter("attended");
									setLimit(20);
								}}
							>
								Atendidos
							</button>
						</fieldset>
						<section
							className="sheet-scroll"
							data-vaul-no-drag
							// biome-ignore lint/a11y/noNoninteractiveTabindex: Scrollable region needs keyboard access even when empty.
							tabIndex={0}
							aria-label="Lista de contatos"
							onFocusCapture={(event) => {
								if (
									event.target instanceof HTMLElement &&
									event.target.matches(":focus-visible")
								)
									setSnap(0.92);
							}}
						>
							{visible.length ? (
								<ul>
									{visible.slice(0, limit).map((contact) => (
										<li key={contact.id}>
											<button
												type="button"
												className="sheet-row"
												aria-current={
													selectedId === contact.id ? "true" : undefined
												}
												onClick={() => {
													choose(contact.id);
													setSnap("210px");
												}}
											>
												<span className="sheet-row-copy">
													<strong>Pedido {contact.reference}</strong>
												</span>
												<span className="sheet-row-tail">
													<span>
														{contact.status === "pending"
															? `Há ${minutesWaiting(contact)} min`
															: "Atendido"}
													</span>
													<ArrowUpRightIcon size={17} />
												</span>
											</button>
										</li>
									))}
								</ul>
							) : (
								<Feedback
									empty={
										filter === "pending"
											? "Tudo em dia por aqui"
											: "Nenhuma conversa confirmada"
									}
								/>
							)}
							{visible.length > limit && (
								<Button variant="ghost" onClick={() => setLimit((n) => n + 20)}>
									Ver mais contatos
								</Button>
							)}
						</section>
					</Drawer.Content>
				</Drawer.Portal>
			</Dialog.Root>
		</Drawer.Root>
	);
}
export { ContactSheet };
