import { Button } from "@chama/ui/primitives";
import { XIcon } from "@phosphor-icons/react";
import { Dialog } from "radix-ui";
import { type ReactNode, type RefObject, useRef } from "react";

function DialogFrame({
	open,
	close,
	title,
	description,
	children,
	busy = false,
	initialFocusRef,
}: {
	open: boolean;
	close: () => void;
	title: string;
	description: string;
	children: ReactNode;
	busy?: boolean;
	initialFocusRef?: RefObject<HTMLElement | null>;
}) {
	const opener = useRef<HTMLElement | null>(null);
	return (
		<Dialog.Root
			open={open}
			onOpenChange={(value) => {
				if (!value && !busy) close();
			}}
		>
			<Dialog.Portal>
				<Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0" />
				<Dialog.Content
					aria-busy={busy}
					className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-32px)] w-[min(600px,calc(100%-24px))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-3xl bg-card bg-admin-warm p-6 text-foreground shadow-admin-warm outline-none duration-300 ease-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95 sm:p-8"
					onOpenAutoFocus={(event) => {
						opener.current =
							document.activeElement instanceof HTMLElement
								? document.activeElement
								: null;
						if (initialFocusRef?.current) {
							event.preventDefault();
							initialFocusRef.current.focus();
						}
					}}
					onCloseAutoFocus={(event) => {
						event.preventDefault();
						if (opener.current?.isConnected) opener.current.focus();
					}}
					onEscapeKeyDown={(event) => {
						if (busy) event.preventDefault();
					}}
					onInteractOutside={(event) => {
						if (busy) event.preventDefault();
					}}
				>
					<div className="mb-6 flex items-start justify-between gap-4">
						<div>
							<Dialog.Title className="font-display text-2xl font-[650] text-foreground">
								{title}
							</Dialog.Title>
							<Dialog.Description className="mt-2 text-sm leading-relaxed text-muted-foreground">
								{description}
							</Dialog.Description>
						</div>
						<Dialog.Close asChild>
							<Button
								variant="ghost"
								size="icon"
								disabled={busy}
								className="min-h-12 min-w-12"
								aria-label="Fechar"
							>
								<XIcon />
							</Button>
						</Dialog.Close>
					</div>
					{children}
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
export { DialogFrame };
