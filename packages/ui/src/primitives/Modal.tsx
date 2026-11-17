import { XIcon } from "@phosphor-icons/react";
import { Dialog } from "radix-ui";
import { type ReactNode, useRef } from "react";
import { Button } from "./Button/Button";

function Modal({
	open,
	onOpenChange,
	title,
	description,
	children,
	restoreFocus,
	closeBlocked = false,
}: {
	open: boolean;
	onOpenChange: (value: boolean) => void;
	title: string;
	description: string;
	children: ReactNode;
	restoreFocus?: (opener: HTMLElement | null) => void;
	closeBlocked?: boolean;
}) {
	const opener = useRef<HTMLElement | null>(null);
	return (
		<Dialog.Root
			open={open}
			onOpenChange={(value) => {
				if (value || !closeBlocked) onOpenChange(value);
			}}
		>
			<Dialog.Portal>
				<Dialog.Overlay
					className={
						"fixed inset-0 bg-[#20252b55] backdrop-blur-[3px] z-50 animate-[overlay-enter_180ms_var(--ease-out)] modal-overlay themed:bg-[#0009]"
					}
				/>
				<Dialog.Content
					className={
						"fixed z-51 left-[50%] top-[50%] transform-[translate(-50%,_-50%)] w-[min(560px,_calc(100vw_-_32px))] max-h-[calc(100dvh_-_48px)] overflow-y-auto overscroll-contain bg-(--card) rounded-2xl p-7 shadow-[0_24px_80px_-24px_#20252b55] animate-[dialog-enter_200ms_var(--ease-out)] modal-content max-760:p-6 max-760:max-h-[calc(100dvh_-_32px)] themed:bg-(--card) themed:text-(--foreground) themed:border themed:border-solid themed:border-(--border)"
					}
					onOpenAutoFocus={() => {
						opener.current =
							document.activeElement instanceof HTMLElement
								? document.activeElement
								: null;
					}}
					onCloseAutoFocus={(event) => {
						event.preventDefault();
						if (restoreFocus) restoreFocus(opener.current);
						else if (opener.current?.isConnected) opener.current.focus();
					}}
				>
					<div
						className={
							"flex justify-between gap-3 mb-6 [&_h2]:text-size-[22px] [&_p]:text-size-sm [&_p]:text-(--muted-foreground) [&_p]:mt-2.5 [&_button]:shrink-0 [&_button]:-mt-2 [&_button]:-mr-2 [&_button]:mb-0 [&_button]:ml-0 modal-heading max-760:[&_h2]:text-size-xl themed:border-(--border)"
						}
					>
						<div>
							<Dialog.Title>{title}</Dialog.Title>
							<Dialog.Description>{description}</Dialog.Description>
						</div>
						<Dialog.Close asChild>
							<Button
								variant="ghost"
								size="icon"
								aria-label="Fechar"
								disabled={closeBlocked}
							>
								<XIcon size={20} />
							</Button>
						</Dialog.Close>
					</div>
					{children}
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
export { Modal };
