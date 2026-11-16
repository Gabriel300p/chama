import logo from "@chama/assets/logos/chama-horizontal-reverso.svg";
import { Button } from "@chama/ui/primitives";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { Dialog } from "radix-ui";
import { useState } from "react";
import { Navigation } from "./Navigation";

function MobileNavigation() {
	const [open, setOpen] = useState(false);
	return (
		<Dialog.Root open={open} onOpenChange={setOpen}>
			<Dialog.Trigger asChild>
				<Button
					className="min-h-12 min-w-12 lg:hidden"
					variant="ghost"
					size="icon"
					aria-label="Abrir navegação"
				>
					<ListIcon />
				</Button>
			</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Overlay className="fixed inset-0 z-40 bg-black/65 lg:hidden" />
				<Dialog.Content className="fixed inset-y-0 left-0 z-50 flex w-[min(300px,85vw)] flex-col bg-card p-6 text-foreground lg:hidden">
					<div className="mb-10 flex items-center justify-between">
						<img
							src={logo}
							width="128"
							height="40"
							alt="Chama"
							className="h-auto w-32"
						/>
						<Dialog.Close asChild>
							<Button
								variant="ghost"
								size="icon"
								aria-label="Fechar navegação"
								className="min-h-12 min-w-12"
							>
								<XIcon />
							</Button>
						</Dialog.Close>
					</div>
					<Dialog.Title className="sr-only">Navegação da operação</Dialog.Title>
					<Dialog.Description className="sr-only">
						Acesse a visão geral, os contatos e a atividade da operação.
					</Dialog.Description>
					<Navigation close={() => setOpen(false)} />
					<p className="mt-auto text-xs text-muted-foreground">
						Chama · Administração
					</p>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
export { MobileNavigation };
