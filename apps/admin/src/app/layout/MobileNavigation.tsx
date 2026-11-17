import logo from "@chama/assets/logos/chama-horizontal-reverso.svg";
import { Button } from "@chama/ui/primitives/button";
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
				<Dialog.Overlay className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 duration-200 motion-reduce:animate-none lg:hidden" />
				<Dialog.Content className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col rounded-r-3xl bg-admin-shell p-5 text-foreground shadow-admin-shell data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left duration-300 motion-reduce:animate-none lg:hidden">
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
						Acesse a visão geral, contatos, lojas, entregadores e configurações.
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
