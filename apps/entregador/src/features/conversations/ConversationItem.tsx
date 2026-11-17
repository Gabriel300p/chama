import { type Contact, minutesWaiting } from "@chama/domain";
import { CheckIcon } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import type { CSSProperties, Ref } from "react";
import { StoreMark } from "../../shared/StoreMark";
import { formatBrasiliaTime } from "../../shared/time";

export function ConversationItem({
	contact,
	active,
	disabled,
	threshold,
	reduced,
	fresh = false,
	rowRef,
	style,
	index,
	total,
	onChoose,
}: {
	contact: Contact;
	active: boolean;
	disabled: boolean;
	threshold: number;
	reduced: boolean;
	fresh?: boolean;
	rowRef?: Ref<HTMLLIElement>;
	style?: CSSProperties;
	index?: number;
	total?: number;
	onChoose: (id: string, keyboard: boolean) => void;
}) {
	const minutes = minutesWaiting(contact);
	const attended = contact.status === "attended";
	return (
		<motion.li
			ref={rowRef}
			style={style}
			data-index={index}
			aria-posinset={index === undefined ? undefined : index + 1}
			aria-setsize={total}
			layout={reduced || index !== undefined ? false : "position"}
			initial={false}
			transition={{ type: "spring", duration: 0.28, bounce: 0 }}
		>
			<motion.button
				type="button"
				className="queue-row conversation-item"
				aria-current={active ? "true" : undefined}
				data-attention={!attended && minutes >= threshold}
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
					{attended ? (
						<>
							<span
								className="history-check-badge"
								data-fresh={fresh}
								aria-hidden="true"
							>
								<CheckIcon className="history-check" weight="bold" />
							</span>
							<time dateTime={contact.attendedAt ?? contact.createdAt}>
								{formatBrasiliaTime(contact.attendedAt ?? contact.createdAt)}
							</time>
						</>
					) : (
						<span>
							{minutes}
							<small> min</small>
						</span>
					)}
				</span>
			</motion.button>
		</motion.li>
	);
}
