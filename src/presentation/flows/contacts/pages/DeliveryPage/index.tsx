import { useNavigate, useSearch } from "@tanstack/react-router";
import { Bell, CircleCheck } from "lucide-react";
import { filterRequests } from "#/domain/chama/format";
import type { RequestFilters } from "#/domain/chama/schema";
import { AppShell } from "#/presentation/components/AppShell";
import { EmptyState } from "#/presentation/components/EmptyState";
import { useChama } from "#/presentation/hooks/useChama";
import { DeliveryCard } from "../../components/DeliveryCard";

const Filters = [
	{ value: "todos", label: "Todos" },
	{ value: "pendente", label: "Aguardando retorno" },
	{ value: "atendida", label: "Atendidos" },
] as const;

function DeliveryPage() {
	const { requests, settings } = useChama();
	const filters = useSearch({ from: "/entregador" });
	const navigate = useNavigate({ from: "/entregador" });
	const visibleRequests = filterRequests(requests, filters);
	const pending = requests.filter(
		(request) => request.status === "pendente",
	).length;
	function changeStatus(status: RequestFilters["status"]) {
		void navigate({ search: { ...filters, status } });
	}
	return (
		<AppShell profile="entregador">
			<div className="page-heading">
				<div>
					<p className="eyebrow">
						SEU ESPAÇO, {settings.driverName.toLocaleUpperCase("pt-BR")}
					</p>
					<h1>
						Um retorno seu
						<br />
						faz a <em>diferença.</em>
					</h1>
					<p>
						Os pedidos de contato das lojas chegam aqui. Resolva uma conversa de
						cada vez.
					</p>
				</div>
				<span className="heading-stamp">
					<Bell size={15} />
					{pending === 1
						? "1 contato aguardando você"
						: `${pending} contatos aguardando você`}
				</span>
			</div>
			<section id="chamados" aria-labelledby="inbox-title">
				<div className="inbox-heading">
					<h2 id="inbox-title">
						Sua caixa de chamados{" "}
						<span className="count-chip">{requests.length}</span>
					</h2>
					<span className="soft-note">
						<CircleCheck size={15} />
						Sem envio externo
					</span>
				</div>
				<fieldset className="filter-tabs" aria-label="Filtrar chamados">
					{Filters.map(({ value, label }) => (
						<button
							key={value}
							type="button"
							onClick={() => changeStatus(value)}
							aria-pressed={filters.status === value}
						>
							{label}
						</button>
					))}
				</fieldset>
				{visibleRequests.length === 0 ? (
					<div className="surface">
						<EmptyState
							title={
								requests.length === 0
									? "Nenhuma solicitação recebida."
									: "Tudo certo por aqui."
							}
							description={
								requests.length === 0
									? "Quando uma loja pedir contato, o aviso aparece aqui com tudo para você retornar."
									: "Não há chamados neste filtro. Escolha outro status para ver os demais."
							}
						/>
					</div>
				) : (
					<div className="delivery-grid">
						{visibleRequests.map((request) => (
							<DeliveryCard key={request.id} request={request} />
						))}
					</div>
				)}
			</section>
		</AppShell>
	);
}

export { DeliveryPage };
