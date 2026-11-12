import {
	Bell,
	Check,
	CheckCheck,
	Copy,
	LoaderCircle,
	Phone,
} from "lucide-react";
import { useState } from "react";
import { Button } from "#/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "#/components/ui/dialog";
import { formatDate, formatPhone } from "#/domain/chama/format";
import { chamaService } from "#/domain/chama/service";
import { StatusBadge } from "#/presentation/components/StatusBadge";
import type { DeliveryCardProps } from "./types";

function DeliveryCard({ request }: DeliveryCardProps) {
	const [confirmOpen, setConfirmOpen] = useState(false);
	const [isPending, setIsPending] = useState(false);
	const [error, setError] = useState("");
	const [isCopied, setIsCopied] = useState(false);
	async function confirm() {
		if (isPending) return;
		setIsPending(true);
		setError("");
		try {
			await chamaService.confirmAttendance(request.id);
			setConfirmOpen(false);
		} catch (caught) {
			setError(
				caught instanceof Error
					? caught.message
					: "Não foi possível confirmar. Tente novamente.",
			);
		} finally {
			setIsPending(false);
		}
	}
	async function copyPhone() {
		try {
			await navigator.clipboard.writeText(formatPhone(request.phone));
			setIsCopied(true);
		} catch {
			setError(
				"Não foi possível copiar. Você pode selecionar o telefone acima.",
			);
		}
	}
	return (
		<article className="surface delivery-card">
			<div className="delivery-card-top">
				<span className="delivery-reference">
					<span className="request-monogram">#</span>
					<span>
						<strong>Pedido {request.reference}</strong>
						<small>
							{request.code} · {formatDate(request.createdAt)}
						</small>
					</span>
				</span>
				<StatusBadge status={request.status} />
			</div>
			<div className="delivery-contact">
				<span className="contact-avatar">
					{request.contactName.slice(0, 2).toLocaleUpperCase("pt-BR")}
				</span>
				<div>
					<strong>{request.contactName}</strong>
					<small>{request.storeName}</small>
				</div>
				<span className="notification-tag">
					<Bell size={13} />
					Aviso simulado
				</span>
			</div>
			<blockquote className="request-message">{request.message}</blockquote>
			<div className="delivery-phone">
				<span>
					<Phone size={17} aria-hidden="true" />
					<span>
						<small>Telefone para retorno</small>
						<strong>{formatPhone(request.phone)}</strong>
					</span>
				</span>
				<Button
					variant="outline"
					className="secondary-button"
					onClick={() => void copyPhone()}
					aria-label={`Copiar telefone de ${request.contactName}`}
				>
					{isCopied ? <Check size={15} /> : <Copy size={15} />}
					{isCopied ? "Copiado" : "Copiar"}
				</Button>
			</div>
			{error ? (
				<p className="error-banner" role="alert">
					{error}
				</p>
			) : null}
			<div className="delivery-action">
				{request.status === "atendida" ? (
					<p className="confirmed-note">
						<CheckCheck size={17} />
						Atendimento confirmado
						{request.attendedAt ? ` · ${formatDate(request.attendedAt)}` : ""}
					</p>
				) : (
					<>
						<p>
							Já retornou o contato?
							<br />
							<span>Confirme para atualizar a operação.</span>
						</p>
						<Button
							className="primary-button"
							onClick={() => setConfirmOpen(true)}
						>
							<CheckCheck size={17} />
							Confirmar atendimento
						</Button>
					</>
				)}
			</div>
			<Dialog
				open={confirmOpen}
				onOpenChange={(open) => {
					if (!isPending) setConfirmOpen(open);
				}}
			>
				<DialogContent className="chama-dialog">
					<DialogTitle>Você já retornou o contato?</DialogTitle>
					<DialogDescription>
						Confirme somente depois de conversar com {request.contactName}. O
						pedido {request.reference} aparecerá como atendido para a loja e o
						Admin.
					</DialogDescription>
					{error ? (
						<p role="alert" className="error-banner">
							{error}
						</p>
					) : null}
					<div className="dialog-actions">
						<Button
							variant="outline"
							className="secondary-button"
							onClick={() => setConfirmOpen(false)}
							disabled={isPending}
						>
							Ainda não
						</Button>
						<Button
							className="primary-button"
							onClick={() => void confirm()}
							disabled={isPending}
						>
							{isPending ? (
								<LoaderCircle className="animate-spin" size={16} />
							) : (
								<Check size={16} />
							)}
							Sim, contato realizado
						</Button>
					</div>
				</DialogContent>
			</Dialog>
		</article>
	);
}

export { DeliveryCard };
