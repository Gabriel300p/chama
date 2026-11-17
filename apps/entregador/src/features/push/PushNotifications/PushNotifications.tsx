import type { Participant } from "@chama/domain";
import { BellRingingIcon, XIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { Drawer } from "vaul";
import { InstallApp } from "../../installation/InstallApp/InstallApp";
import { usePushActivation } from "./usePushActivation";

export function PushNotifications({
	pair,
	suspended = false,
}: {
	pair: Participant;
	suspended?: boolean;
}) {
	const push = usePushActivation(pair);
	const [open, setOpen] = useState(false);
	const offered = useRef(false);
	useEffect(() => {
		if (push.active) {
			setOpen(false);
			return;
		}
		if (offered.current || !push.configuration.data?.enabled) return;
		if (
			push.needsInstall ||
			(push.supported && push.permission === "default") ||
			(push.invite && push.permission === "denied") ||
			push.error
		) {
			offered.current = true;
			setOpen(true);
		}
	}, [
		push.active,
		push.configuration.data?.enabled,
		push.needsInstall,
		push.supported,
		push.permission,
		push.invite,
		push.error,
	]);
	const blocked = push.permission === "denied";
	return (
		<Drawer.Root
			open={open && !suspended}
			onOpenChange={setOpen}
			shouldScaleBackground={false}
		>
			<Drawer.Portal>
				<Drawer.Overlay className="courier-drawer-overlay" />
				<Drawer.Content
					className="courier-drawer permission-drawer"
					aria-describedby="permission-description"
					onCloseAutoFocus={(event) => {
						event.preventDefault();
						document
							.querySelector<HTMLButtonElement>(".notification-trigger")
							?.focus();
					}}
				>
					<Drawer.Handle
						className="courier-drawer-handle"
						aria-label="Arrastar para fechar permissão de notificações"
					/>
					<div className="drawer-heading">
						<div>
							<Drawer.Title>Receba os avisos</Drawer.Title>
							<Drawer.Description id="permission-description">
								Saiba quando uma loja pedir retorno, mesmo fora do Chama.
							</Drawer.Description>
						</div>
						<Drawer.Close
							className="icon-button"
							aria-label="Fechar solicitação de notificações"
						>
							<XIcon aria-hidden="true" />
						</Drawer.Close>
					</div>
					<div className="permission-content">
						{push.needsInstall ? (
							<>
								<p>
									Para receber no iPhone, instale o Chama na tela de início e
									abra pelo ícone do app.
								</p>
								<InstallApp />
							</>
						) : blocked ? (
							<p>
								As notificações estão bloqueadas. Você pode permitir os avisos
								nos ajustes do navegador ou do aplicativo.
							</p>
						) : (
							<p>
								A notificação mostra apenas a loja e o pedido. Os detalhes ficam
								dentro do app.
							</p>
						)}
						{push.error && (
							<p role="alert" className="permission-error">
								{push.error}
							</p>
						)}
						{!push.needsInstall && !blocked && push.supported && (
							<button
								type="button"
								className="permission-allow"
								disabled={push.pending}
								onClick={() => void push.activate()}
							>
								<BellRingingIcon weight="bold" aria-hidden="true" />
								{push.pending ? "Ativando…" : "Permitir notificações"}
							</button>
						)}
						<Drawer.Close className="permission-later">
							{blocked || push.needsInstall
								? "Continuar no Chama"
								: "Agora não"}
						</Drawer.Close>
					</div>
				</Drawer.Content>
			</Drawer.Portal>
		</Drawer.Root>
	);
}
