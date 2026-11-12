import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import {
	ArrowRight,
	ArrowUpRight,
	CheckCheck,
	Clock3,
	Inbox,
	Search,
	Settings2,
	SlidersHorizontal,
} from "lucide-react";
import { useState } from "react";
import { Button } from "#/components/ui/button";
import { filterRequests, formatDate, formatPhone } from "#/domain/chama/format";
import type { RequestFilters } from "#/domain/chama/schema";
import { AppShell } from "#/presentation/components/AppShell";
import { EmptyState } from "#/presentation/components/EmptyState";
import { StatusBadge } from "#/presentation/components/StatusBadge";
import { useChama } from "#/presentation/hooks/useChama";
import { RequestDetails } from "../../components/RequestDetails";

const StatusFilters = [
	{ value: "todos", label: "Todos os contatos" },
	{ value: "pendente", label: "Aguardando retorno" },
	{ value: "atendida", label: "Atendidos" },
] as const;

function AdminPage() {
	const { requests } = useChama();
	const filters = useSearch({ from: "/admin" });
	const navigate = useNavigate({ from: "/admin" });
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const visibleRequests = filterRequests(requests, filters);
	const selectedRequest =
		requests.find((request) => request.id === selectedId) ?? null;
	const pending = requests.filter(
		(request) => request.status === "pendente",
	).length;
	const metrics = [
		{
			label: "Contatos solicitados",
			value: requests.length,
			description: "Criados nesta sessão",
			icon: Inbox,
			tone: "neutral",
		},
		{
			label: "Aguardando retorno",
			value: pending,
			description: "Conversas para resolver",
			icon: Clock3,
			tone: "amber",
		},
		{
			label: "Atendimentos confirmados",
			value: requests.length - pending,
			description: "Confirmados pelo entregador",
			icon: CheckCheck,
			tone: "green",
		},
	];
	function updateFilters(updates: Partial<RequestFilters>) {
		void navigate({ search: { ...filters, ...updates }, replace: true });
	}
	return (
		<AppShell profile="admin">
			<div className="page-heading admin-heading">
				<div>
					<p className="eyebrow">VISÃO DA OPERAÇÃO</p>
					<h1>
						Cada contato,
						<br />
						um passo para <em>resolver.</em>
					</h1>
					<p>Uma visão clara das conversas que movem suas entregas.</p>
				</div>
				<Button variant="outline" className="secondary-button" asChild>
					<Link to="/configuracoes">
						<Settings2 size={16} />
						Configurar operação
						<ArrowUpRight size={15} />
					</Link>
				</Button>
			</div>
			<div className="metrics-grid">
				{metrics.map(({ label, value, description, icon: Icon, tone }) => (
					<section
						className="surface metric"
						key={label}
						data-tone={tone}
						aria-label={label}
					>
						<div>
							<span>{label}</span>
							<span className="metric-icon">
								<Icon size={18} />
							</span>
						</div>
						<strong>{String(value).padStart(2, "0")}</strong>
						<p>
							<span className="metric-dot" />
							{description}
						</p>
					</section>
				))}
			</div>
			<section className="surface admin-panel" aria-labelledby="contacts-title">
				<div className="section-heading">
					<div>
						<h2 id="contacts-title">
							Contatos da operação{" "}
							<span className="count-chip">{requests.length}</span>
						</h2>
						<p>Do primeiro chamado ao atendimento confirmado.</p>
					</div>
					<SlidersHorizontal size={19} aria-hidden="true" />
				</div>
				<div className="admin-toolbar">
					<fieldset className="filter-tabs" aria-label="Status dos contatos">
						{StatusFilters.map(({ value, label }) => (
							<button
								type="button"
								key={value}
								aria-pressed={filters.status === value}
								onClick={() => updateFilters({ status: value })}
							>
								{label}
							</button>
						))}
					</fieldset>
					<div className="search-controls">
						<label className="search-field">
							<Search size={16} aria-hidden="true" />
							<span className="sr-only">Buscar contatos</span>
							<input
								value={filters.busca}
								maxLength={120}
								placeholder="Buscar pedido, nome ou loja"
								onChange={(event) =>
									updateFilters({ busca: event.target.value })
								}
							/>
						</label>
						<label className="period-select">
							<span className="sr-only">Período dos contatos</span>
							<select
								value={filters.periodo}
								onChange={(event) =>
									updateFilters({
										periodo: event.target.value === "hoje" ? "hoje" : "todos",
									})
								}
							>
								<option value="todos">Toda a sessão</option>
								<option value="hoje">Hoje</option>
							</select>
						</label>
					</div>
				</div>
				{visibleRequests.length === 0 ? (
					<EmptyState
						title={
							requests.length === 0
								? "A operação começa com o primeiro chama."
								: "Nenhum contato encontrado."
						}
						description={
							requests.length === 0
								? "As solicitações criadas pela loja aparecem aqui, prontas para acompanhar."
								: "Tente outra busca ou remova os filtros para ver os demais contatos."
						}
					>
						{requests.length === 0 ? (
							<Button variant="outline" className="secondary-button" asChild>
								<Link to="/">
									Criar primeiro contato
									<ArrowRight size={15} />
								</Link>
							</Button>
						) : (
							<Button
								variant="outline"
								className="secondary-button"
								onClick={() =>
									updateFilters({
										status: "todos",
										busca: "",
										periodo: "todos",
									})
								}
							>
								Limpar filtros
							</Button>
						)}
					</EmptyState>
				) : (
					<>
						<div className="table-container">
							<table className="contacts-table">
								<caption className="sr-only">
									Solicitações de contato compartilhadas entre os perfis
								</caption>
								<thead>
									<tr>
										<th scope="col">Pedido / solicitação</th>
										<th scope="col">Solicitante</th>
										<th scope="col">Recebido em</th>
										<th scope="col">Atendimento</th>
										<th scope="col">
											<span className="sr-only">Detalhes</span>
										</th>
									</tr>
								</thead>
								<tbody>
									{visibleRequests.map((request) => (
										<tr key={request.id}>
											<td>
												<strong>{request.reference}</strong>
												<small>{request.code}</small>
											</td>
											<td>
												<strong>{request.contactName}</strong>
												<small>{formatPhone(request.phone)}</small>
											</td>
											<td>
												<span>{formatDate(request.createdAt)}</span>
											</td>
											<td>
												<StatusBadge status={request.status} />
											</td>
											<td>
												<Button
													variant="ghost"
													size="icon"
													className="row-button"
													onClick={() => setSelectedId(request.id)}
													aria-label={`Ver detalhes de ${request.reference}`}
												>
													<ArrowUpRight size={18} />
												</Button>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
						<div className="admin-mobile-list">
							{visibleRequests.map((request) => (
								<button
									type="button"
									key={request.id}
									className="mobile-contact-row"
									onClick={() => setSelectedId(request.id)}
								>
									<span>
										<strong>{request.reference}</strong>
										<small>
											{request.contactName} · {request.code}
										</small>
									</span>
									<StatusBadge status={request.status} />
									<ArrowUpRight size={17} />
								</button>
							))}
						</div>
					</>
				)}
				<div className="table-footer">
					<span>
						{visibleRequests.length} de {requests.length}{" "}
						{requests.length === 1 ? "contato" : "contatos"}
					</span>
					<span>Atendimento depende de confirmação manual.</span>
				</div>
			</section>
			<RequestDetails
				request={selectedRequest}
				onClose={() => setSelectedId(null)}
			/>
		</AppShell>
	);
}

export { AdminPage };
