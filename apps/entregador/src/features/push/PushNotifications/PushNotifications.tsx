import type { Participant } from "@chama/domain";
import { BellRingingIcon, XIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { Drawer } from "vaul";
import { InstallApp } from "../../installation/index";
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
			offered.current = false;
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
				<Drawer.Overlay
					className={
						"courier-drawer-overlay fixed inset-0 z-30 backdrop-blur-[4px] bg-[#000c]"
					}
				/>
				<Drawer.Content
					className={
						"courier-drawer permission-drawer fixed z-31 bottom-0 left-[50%] w-full max-w-120 max-h-[88dvh] flex flex-col pt-3 px-5.5 pb-[calc(24px_+_env(safe-area-inset-bottom))] [&_h2]:font-[family-name:Manrope,_system-ui,_sans-serif] [&_svg]:stroke-[none] [&_.store-logo]:w-11 [&_.store-logo]:h-11 [&_.store-logo_svg]:stroke-current motion-reduce:duration-80 bg-(--surface) text-(--text) font-[family-name:var(--font-body)] shadow-[0_-16px_64px_#0008] rounded-[28px_28px_0_0] [&_.drawer-heading_h2]:font-[family-name:var(--font-display)] [&_.drawer-heading_h2]:text-size-[25px] [&_.drawer-heading_h2]:font-[650] [&_.drawer-heading_p]:text-[#aaafac] [&_.drawer-heading]:items-start [&_.drawer-heading]:gap-5 [&_.drawer-heading_p]:mt-2 [&_.drawer-heading_p]:text-size-sm [&_.drawer-heading_p]:leading-[1.6]"
					}
					aria-describedby="permission-description"
					onCloseAutoFocus={(event) => {
						event.preventDefault();
						document
							.querySelector<HTMLButtonElement>(".notification-trigger")
							?.focus();
					}}
				>
					<Drawer.Handle
						className={
							"courier-drawer-handle w-10.5 h-1.25 shrink-0 mt-0 mx-auto mb-5.5 bg-[#606b65]"
						}
						aria-label="Arrastar para fechar permissão de notificações"
					/>
					<div
						className={
							"drawer-heading flex shrink-0 items-center justify-between mb-6 [&_h2]:font-[family-name:ChamaBricolage,_sans-serif] [&_h2]:text-size-[27px] [&_h2]:font-semibold [&_p]:text-size-xs [&_p]:text-[#c1b5ac] [&_p]:mt-1.25"
						}
					>
						<div>
							<Drawer.Title>Receba os avisos</Drawer.Title>
							<Drawer.Description id="permission-description">
								Saiba quando uma loja pedir retorno, mesmo fora do Chama.
							</Drawer.Description>
						</div>
						<Drawer.Close
							className={
								"icon-button grid place-items-center w-11 h-11 border border-solid border-[#ffffff20] rounded-full bg-[#ffffff05] text-(--text)"
							}
							aria-label="Fechar solicitação de notificações"
						>
							<XIcon aria-hidden="true" />
						</Drawer.Close>
					</div>
					<div
						className={
							"permission-content min-h-0 overflow-y-auto overscroll-contain grid gap-4.5 text-[#b8c0bb] text-size-sm leading-[1.7]"
						}
					>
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
							<p role="alert" className={"permission-error text-[#ffc4ae]"}>
								{push.error}
							</p>
						)}
						{!push.needsInstall && !blocked && push.supported && (
							<button
								type="button"
								className={
									"permission-allow flex items-center justify-center gap-2.5 w-full min-h-13 p-3 border-0 rounded-[14px] bg-[#84cbb7] text-[#10201a] text-size-sm font-bold [&_svg]:w-5 [&_svg]:h-5 [&_svg]:stroke-[none] disabled:opacity-65"
								}
								disabled={push.pending}
								onClick={() => void push.activate()}
							>
								<BellRingingIcon weight="bold" aria-hidden="true" />
								{push.pending ? "Ativando…" : "Permitir notificações"}
							</button>
						)}
						<Drawer.Close
							className={
								"permission-later min-h-12 border-0 bg-transparent text-[#c8ceca] text-size-sm"
							}
						>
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
