import { Participants } from "@chama/domain";
import { Button, Input } from "@chama/ui";
import {
	FunnelSimpleIcon,
	MagnifyingGlassIcon,
	XIcon,
} from "@phosphor-icons/react";
import type { Filters as FiltersValue } from "../hooks/useFilters";

function Filters({
	value,
	update,
	clear,
	active,
}: {
	value: FiltersValue;
	update: (patch: Partial<FiltersValue>) => void;
	clear: () => void;
	active: boolean;
}) {
	return (
		<div className="filter-toolbar">
			<Input
				id="contact-search"
				variant="search"
				aria-label="Buscar referência"
				placeholder="Buscar referência do pedido"
				leftIcon={<MagnifyingGlassIcon size={18} />}
				value={value.search}
				onChange={(e) => update({ search: e.target.value })}
			/>
			<div className="filter-selects">
				<FunnelSimpleIcon size={18} aria-hidden="true" />
				<select
					aria-label="Status"
					value={value.status}
					onChange={(e) =>
						update({ status: e.target.value as FiltersValue["status"] })
					}
				>
					<option value="all">Todos os status</option>
					<option value="pending">Aguardando retorno</option>
					<option value="attended">Conversa confirmada</option>
				</select>
				<select
					aria-label="Loja"
					value={value.store}
					onChange={(e) => update({ store: e.target.value })}
				>
					<option value="all">Todas as lojas</option>
					{Participants.map((p) => (
						<option key={p.id} value={p.id}>
							{p.store}
						</option>
					))}
				</select>
				<select
					aria-label="Entregador"
					value={value.courier}
					onChange={(e) => update({ courier: e.target.value })}
				>
					<option value="all">Todos os entregadores</option>
					{Participants.map((p) => (
						<option key={p.id} value={p.courierId}>
							{p.courier.split(" ")[0]}
						</option>
					))}
				</select>
				{active && (
					<Button variant="ghost" onClick={clear}>
						<XIcon size={16} />
						Limpar
					</Button>
				)}
			</div>
		</div>
	);
}
export { Filters };
