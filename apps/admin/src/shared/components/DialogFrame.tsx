import { Button } from "@chama/ui/primitives";
import { XIcon } from "@phosphor-icons/react";
import { Dialog } from "radix-ui";
import { type ReactNode, useRef } from "react";

function DialogFrame({
	open,
	close,
	title,
	description,
	children,
	busy = false,
}: {
	open: boolean;
	close: () => void;
	title: string;
	description: string;
	children: ReactNode;
	busy?: boolean;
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
				<Dialog.Overlay className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm" />
				<Dialog.Content
					className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-32px)] w-[min(560px,calc(100%-32px))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-2xl bg-card p-6 text-foreground shadow-2xl sm:p-8"
					onOpenAutoFocus={() => {
						opener.current =
							document.activeElement instanceof HTMLElement
								? document.activeElement
								: null;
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
							<Dialog.Title className="font-display text-2xl font-[550]">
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
