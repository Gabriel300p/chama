import { Button, Modal } from "@chama/ui";
import { BellRingingIcon, CheckIcon, CopyIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { InstallApp } from "../InstallApp";
import { usePushActivation } from "./usePushActivation";

export function PushNotifications({
	open,
	onOpenChange,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
}) {
	const push = usePushActivation();
	const [copied, setCopied] = useState("");
	return (
		<Modal
			className="push-modal"
			restoreFocus={() =>
				document
					.querySelector<HTMLButtonElement>(".notification-trigger")
					?.focus()
			}
			open={open}
			onOpenChange={onOpenChange}
			title="O Chama vai com você"
			description="Receba um aviso quando a loja pedir retorno e um lembrete se a conversa continuar pendente."
		>
			<div className="push-activation">
				<div className="push-preview">
					<BellRingingIcon weight="fill" aria-hidden="true" />
					<div>
						<strong>A loja solicita retorno</strong>
						<p>Pedido 2088 · Toque para ver a solicitação.</p>
					</div>
				</div>
				<p className="push-caption">
					Na tela bloqueada aparecem somente a loja e o pedido. Telefone, nome e
					observação ficam no app.
				</p>
				{push.needsInstall && (
					<div className="push-instructions">
						<strong>Primeiro, adicione à tela inicial</strong>
						<p>
							No Safari, toque em Compartilhar → Adicionar à Tela de Início.
							Depois abra pelo ícone do Entregador.
						</p>
						<p>
							Copie o convite antes de instalar. Se ele não aparecer no app,
							cole abaixo.
						</p>
						<InstallApp />
					</div>
				)}
				{!push.supported && !push.needsInstall && (
					<p className="push-feedback">
						Este navegador não oferece push. Você continua recebendo os avisos
						dentro do app.
					</p>
				)}
				{push.configuration.isPending && (
					<output>Consultando os avisos…</output>
				)}
				{push.configuration.isError && (
					<div role="alert">
						<p>Não foi possível consultar os avisos.</p>
						<Button
							variant="secondary"
							onClick={() => void push.configuration.refetch()}
						>
							Tentar novamente
						</Button>
					</div>
				)}
				{push.configuration.data && !push.configuration.data.enabled && (
					<p className="push-feedback">
						Os avisos no celular ainda não estão disponíveis nesta demonstração.
					</p>
				)}
				{push.expired && (
					<p className="push-feedback">
						O vínculo expirou ou a demonstração foi reiniciada. Gere outro
						convite pelo botão QR Code do Entregador.
					</p>
				)}
				{(!push.device || push.expired || push.invite) && (
					<label className="push-invite-label">
						Convite de conexão
						<input
							type="text"
							autoComplete="off"
							value={push.invite}
							onChange={(event) => push.setInvite(event.target.value)}
							placeholder="Cole o link do convite"
						/>
					</label>
				)}
				{push.needsInstall && push.invite && (
					<Button
						variant="secondary"
						className="min-h-12 w-full"
						onClick={() =>
							void navigator.clipboard.writeText(push.invite).then(
								() => setCopied("Convite copiado."),
								() =>
									setCopied(
										"Selecione o convite e copie pelo menu do celular.",
									),
							)
						}
					>
						<CopyIcon aria-hidden="true" /> Copiar convite
					</Button>
				)}
				{push.active ? (
					<>
						<p className="push-connected">
							<CheckIcon weight="bold" aria-hidden="true" /> Avisos ativados
							neste aparelho
						</p>
						<Button
							variant="secondary"
							className="min-h-12 w-full"
							disabled={push.pending}
							onClick={() => void push.deactivate()}
						>
							{push.pending ? "Desativando…" : "Desativar neste aparelho"}
						</Button>
					</>
				) : (
					<Button
						className="push-enable"
						disabled={
							push.pending ||
							!push.supported ||
							push.needsInstall ||
							!push.configuration.data?.enabled ||
							(!push.invite && (!push.device || !!push.expired))
						}
						onClick={() => void push.activate()}
					>
						<BellRingingIcon weight="bold" aria-hidden="true" />
						{push.pending ? "Ativando…" : "Ativar notificações"}
					</Button>
				)}
				{push.permission === "denied" && (
					<p className="push-caption">
						O navegador bloqueou os avisos. Para ativar, permita as notificações
						nos ajustes do site ou do aplicativo.
					</p>
				)}
				<output className="push-feedback">{push.message || copied}</output>
				<p className="push-caption">
					Vínculo temporário de até 2 horas. Receber ou abrir um aviso não
					confirma a conversa.
				</p>
			</div>
		</Modal>
	);
}
