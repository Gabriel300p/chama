import { Bell, ShieldCheck } from "lucide-react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "#/components/ui/dialog";
import { formatDate, formatPhone } from "#/domain/chama/format";
import { StatusBadge } from "#/presentation/components/StatusBadge";
import type { RequestDetailsProps } from "./types";

function RequestDetails({ request, onClose }: RequestDetailsProps) {
	return (
		<Dialog
			open={Boolean(request)}
			onOpenChange={(open) => {
				if (!open) onClose();
			}}
		>
			<DialogContent className="chama-dialog">
				{request ? (
					<>
						<p className="eyebrow">{request.code} · DETALHES DO CONTATO</p>
						<DialogTitle>Pedido {request.reference}</DialogTitle>
						<DialogDescription>
							Registro compartilhado da solicitação de contato.
						</DialogDescription>
						<StatusBadge status={request.status} />
						<blockquote className="request-message">
							{request.message}
						</blockquote>
						<dl className="detail-grid">
							<div>
								<dt>Solicitante</dt>
								<dd>{request.contactName}</dd>
							</div>
							<div>
								<dt>Loja</dt>
								<dd>{request.storeName}</dd>
							</div>
							<div>
								<dt>Telefone para retorno</dt>
								<dd>{formatPhone(request.phone)}</dd>
							</div>
							<div>
								<dt>Criado em</dt>
								<dd>{formatDate(request.createdAt)}</dd>
							</div>
							<div>
								<dt>Entregador</dt>
								<dd>{request.driverName}</dd>
							</div>
							<div>
								<dt>Telefone interno do entregador</dt>
								<dd>{formatPhone(request.driverPhone)}</dd>
							</div>
						</dl>
						<div className="detail-timeline">
							<p>
								<Bell size={15} />
								Aviso simulado gerado em {formatDate(request.notifiedAt)}
							</p>
							{request.attendedAt ? (
								<p>
									<ShieldCheck size={15} />
									Atendimento confirmado em {formatDate(request.attendedAt)}
								</p>
							) : (
								<p>O entregador ainda não confirmou o atendimento.</p>
							)}
						</div>
					</>
				) : null}
			</DialogContent>
		</Dialog>
	);
}

export { RequestDetails };
