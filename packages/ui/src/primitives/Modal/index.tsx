import { XIcon } from "@phosphor-icons/react";
import { Dialog } from "radix-ui";
import { type ReactNode, useRef } from "react";
import { Button } from "../../primitives/Button";

function Modal({
	open,
	onOpenChange,
	title,
	description,
	children,
	restoreFocus,
	className,
}: {
	open: boolean;
	onOpenChange: (value: boolean) => void;
	title: string;
	description: string;
	children: ReactNode;
	restoreFocus?: (opener: HTMLElement | null) => void;
	className?: string;
}) {
	const opener = useRef<HTMLElement | null>(null);
	return (
		<Dialog.Root open={open} onOpenChange={onOpenChange}>
			<Dialog.Portal>
				<Dialog.Overlay className="modal-overlay" />
				<Dialog.Content
					className={["modal-content", className].filter(Boolean).join(" ")}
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
					<div className="modal-heading">
						<div>
							<Dialog.Title>{title}</Dialog.Title>
							<Dialog.Description>{description}</Dialog.Description>
						</div>
						<Dialog.Close asChild>
							<Button variant="ghost" size="icon" aria-label="Fechar">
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
