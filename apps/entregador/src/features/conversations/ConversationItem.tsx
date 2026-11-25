import { type Contact, minutesWaiting } from "@chama/domain";
import { cn } from "@chama/ui/cn";
import {
	CheckIcon,
	MinusCircleIcon,
	WarningCircleIcon,
} from "@phosphor-icons/react";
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
	const attended = contact.status !== "pending";
	const late = !attended && minutes >= threshold;
	const ResultIcon = !contact.courierConfirmedAt ? MinusCircleIcon : CheckIcon;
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
				className={
					'queue-row conversation-item flex items-center gap-2.75 w-full border-0 border-b border-solid border-b-(--line) bg-transparent py-3.25 px-0 text-left [&_.store-logo]:w-9.5 [&_.store-logo]:h-9.5 [&_.store-logo]:rounded-xl [&_.store-logo]:text-size-[21px] [&_.store-logo_svg]:w-5.75 [&_.store-logo_svg]:h-5.75 [&[aria-current="true"]_.row-state]:bg-(--attention) [&[aria-current="true"]_.row-state]:shadow-[0_0_12px_#ea580c66] [&[aria-current="true"]_.row-copy_strong]:text-[#eee8e1] [&[data-attention="true"]_.row-tail]:text-(--attention) [&_.row-copy_>_.pending-contact-caption]:flex [&_.row-copy_>_.pending-contact-caption]:items-center [&_.row-copy_>_.pending-contact-caption]:gap-1.5 [&_.row-copy_>_.pending-contact-caption]:flex-wrap [&_.pending-focus-label]:invisible [&_.pending-focus-label]:opacity-0 [&_.pending-focus-label]:py-0.5 [&_.pending-focus-label]:px-1.25 [&_.pending-focus-label]:rounded-[5px] [&_.pending-focus-label]:bg-[#383b3e] [&_.pending-focus-label]:text-[#e3e5e7] [&_.pending-focus-label]:text-size-[9px] [&_.pending-focus-label]:font-[650] [&_.pending-focus-label]:leading-normal [&_.pending-focus-label]:transition-[opacity] [&_.pending-focus-label]:duration-160 [&_.pending-focus-label]:ease-[ease] [&[aria-current="true"]_.pending-focus-label]:visible [&[aria-current="true"]_.pending-focus-label]:opacity-100 [&_.row-copy_strong]:wrap-anywhere [&_.store-logo]:shrink-0 [&_.row-tail]:shrink-0 motion-reduce:[&_.pending-focus-label]:duration-80'
				}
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
				<span
					className={
						"row-copy min-w-0 flex-1 [&_strong]:text-size-label [&_strong]:font-[650] [&_strong]:block [&_small]:block [&_small]:text-size-caption [&_small]:text-(--muted) [&_small]:mt-1 [&_>_span]:block [&_>_span]:text-size-caption [&_>_span]:text-(--muted) [&_>_span]:mt-1"
					}
				>
					<strong>{contact.store}</strong>
					<span className="pending-contact-caption">
						<span>Pedido {contact.reference}</span>
						{!attended && (
							<span className="pending-focus-label" aria-hidden={!active}>
								Em foco
							</span>
						)}
					</span>
				</span>
				<span
					className={cn(
						"row-tail flex items-center gap-2.5 text-size-sm whitespace-nowrap text-(--muted) [&_small]:text-size-[9px] [&_small]:font-[450] [&_.row-state]:w-1.5 [&_.row-state]:h-1.5",
						attended && "text-size-2xs",
						late &&
							"gap-1.5 rounded-lg bg-(--attention)/10 px-2 py-1.5 text-(--attention)",
					)}
				>
					{attended ? (
						<>
							<span
								className={
									'history-check-badge grid place-items-center w-4.5 h-7 bg-none shadow-none [&[data-fresh="true"]]:animate-[receipt-check_380ms_cubic-bezier(0.22,_1,_0.36,_1)_both] motion-reduce:[&[data-fresh="true"]]:animate-none'
								}
								data-fresh={fresh}
								aria-hidden="true"
							>
								<ResultIcon
									className={
										!contact.courierConfirmedAt
											? "size-4 text-(--muted)"
											: "history-check size-4 text-(--confirmed)"
									}
									weight="bold"
								/>
							</span>
							<time
								dateTime={
									contact.courierConfirmedAt ??
									contact.closedAt ??
									contact.createdAt
								}
							>
								{formatBrasiliaTime(
									contact.courierConfirmedAt ??
										contact.closedAt ??
										contact.createdAt,
								)}
							</time>
						</>
					) : (
						<>
							{late && (
								<WarningCircleIcon
									weight="fill"
									className="size-3.5 stroke-none"
									aria-hidden="true"
								/>
							)}
							<span className={cn(late && "flex flex-col items-end gap-0.5")}>
								{late && <small className="font-semibold">Atrasado</small>}
								<span>
									{minutes}
									<small> min</small>
								</span>
							</span>
						</>
					)}
				</span>
			</motion.button>
		</motion.li>
	);
}
