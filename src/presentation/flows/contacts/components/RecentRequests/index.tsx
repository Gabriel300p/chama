import { ArrowUpRight } from "lucide-react";
import { formatDate } from "#/domain/chama/format";
import { EmptyState } from "#/presentation/components/EmptyState";
import { StatusBadge } from "#/presentation/components/StatusBadge";
import { useChama } from "#/presentation/hooks/useChama";

function RecentRequests() {
	const { requests } = useChama();
	return (
		<section
			id="recentes"
			className="surface recent-panel"
			aria-labelledby="recent-title"
		>
			<div className="section-heading">
				<div>
					<h2 id="recent-title">
						Seus contatos nesta sessão{" "}
						<span className="count-chip">{requests.length}</span>
					</h2>
					<p>Da solicitação ao retorno, tudo no mesmo lugar.</p>
				</div>
				<ArrowUpRight size={19} aria-hidden="true" />
			</div>
			{requests.length === 0 ? (
				<EmptyState
					title="Sua primeira conversa começa acima."
					description="Ao solicitar um contato, você acompanha o atendimento por aqui."
				/>
			) : (
				<ul className="recent-list">
					{requests.map((request) => (
						<li key={request.id}>
							<span className="request-monogram">#</span>
							<div className="recent-description">
								<strong>Pedido {request.reference}</strong>
								<span>
									{request.code} <span aria-hidden="true">·</span>{" "}
									{formatDate(request.createdAt)}
								</span>
							</div>
							<StatusBadge status={request.status} />
						</li>
					))}
				</ul>
			)}
		</section>
	);
}

export { RecentRequests };
