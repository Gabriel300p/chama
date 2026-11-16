import { type Contact, minutesWaiting } from "@chama/domain";
import { motion } from "framer-motion";
import { StoreMark } from "../StoreMark";

export function PendingContactItem({
	contact,
	active,
	disabled,
	threshold,
	reduced,
	onChoose,
}: {
	contact: Contact;
	active: boolean;
	disabled: boolean;
	threshold: number;
	reduced: boolean;
	onChoose: (id: string, keyboard: boolean) => void;
}) {
	const minutes = minutesWaiting(contact);
	return (
		<motion.li
			layout={reduced ? false : "position"}
			initial={false}
			transition={{ type: "spring", duration: 0.28, bounce: 0 }}
		>
			<motion.button
				type="button"
				className="queue-row pending-contact-item"
				aria-current={active ? "true" : undefined}
				data-attention={minutes >= threshold}
				disabled={disabled}
				initial={false}
				animate={{
					paddingTop: active ? 17 : 13,
					paddingBottom: active ? 17 : 13,
					y: active && !reduced ? -2 : 0,
					scale: 1,
				}}
				transition={
					reduced
						? { duration: 0 }
						: { type: "spring", duration: 0.28, bounce: 0 }
				}
				whileTap={
					disabled || reduced
						? undefined
						: { scale: 0.98, y: 0, transition: { duration: 0.1 } }
				}
				onClick={(event) => onChoose(contact.id, event.detail === 0)}
			>
				<StoreMark storeId={contact.storeId} store={contact.store} />
				<span className="row-copy">
					<strong>{contact.store}</strong>
					<span className="pending-contact-caption">
						<span>Pedido {contact.reference}</span>
						<span className="pending-focus-label" aria-hidden={!active}>
							Em foco
						</span>
					</span>
				</span>
				<span className="row-tail">
					<span>
						{minutes}
						<small> min</small>
					</span>
				</span>
			</motion.button>
		</motion.li>
	);
}
