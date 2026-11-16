import { Participants } from "@chama/domain";
import { Button, Input, Select } from "@chama/ui/primitives";
import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import type { ContactSearch } from "../schemas/search";

function ContactFilters({
	filters,
	update,
	clear,
	active,
}: {
	filters: ContactSearch;
	update: (patch: Partial<ContactSearch>) => void;
	clear: () => void;
	active: boolean;
}) {
	return (
		<div className="space-y-4 p-5 sm:p-6">
			<div className="flex flex-wrap items-center justify-between gap-4">
				<div className="w-full sm:max-w-sm">
					<label htmlFor="contact-search" className="sr-only">
						Buscar referência
					</label>
					<Input
						id="contact-search"
						variant="filled"
						className="pl-11 text-sm"
						placeholder="Buscar referência do pedido"
						leftIcon={
							<MagnifyingGlassIcon className="size-4 text-muted-foreground" />
						}
						value={filters.search}
						onChange={(event) => update({ search: event.target.value })}
					/>
				</div>
				<div className="flex items-center gap-3">
					<span className="text-xs text-muted-foreground">
						Filtre para encontrar um contato
					</span>
					{active && (
						<Button
							className="min-h-12 text-xs"
							variant="ghost"
							onClick={clear}
						>
							<XIcon />
							Limpar
						</Button>
					)}
				</div>
			</div>
			<div className="grid gap-3 min-[360px]:grid-cols-2 xl:grid-cols-4">
				<label
					htmlFor="filter-status"
					className="space-y-2 text-xs text-muted-foreground"
				>
					<span>Status</span>
					<Select
						id="filter-status"
						aria-label="Status"
						className="text-sm"
						value={filters.status}
						onChange={(event) =>
							update({ status: event.target.value as ContactSearch["status"] })
						}
					>
						<option value="all">Todos</option>
						<option value="pending">Aguardando retorno</option>
						<option value="attended">Conversa confirmada</option>
					</Select>
				</label>
				<label
					htmlFor="filter-store"
					className="space-y-2 text-xs text-muted-foreground"
				>
					<span>Loja</span>
					<Select
						id="filter-store"
						aria-label="Loja"
						className="text-sm"
						value={filters.store}
						onChange={(event) => update({ store: event.target.value })}
					>
						<option value="all">Todas</option>
						{Participants.map((pair) => (
							<option key={pair.id} value={pair.id}>
								{pair.store}
							</option>
						))}
					</Select>
				</label>
				<label
					htmlFor="filter-courier"
					className="space-y-2 text-xs text-muted-foreground"
				>
					<span>Entregador</span>
					<Select
						id="filter-courier"
						aria-label="Entregador"
						className="text-sm"
						value={filters.courier}
						onChange={(event) => update({ courier: event.target.value })}
					>
						<option value="all">Todos</option>
						{Participants.map((pair) => (
							<option key={pair.courierId} value={pair.courierId}>
								{pair.courier}
							</option>
						))}
					</Select>
				</label>
				<label
					htmlFor="filter-period"
					className="space-y-2 text-xs text-muted-foreground"
				>
					<span>Período de criação</span>
					<Select
						id="filter-period"
						aria-label="Período de criação"
						className="text-sm"
						value={filters.period}
						onChange={(event) =>
							update({ period: event.target.value as ContactSearch["period"] })
						}
					>
						<option value="today">Hoje</option>
						<option value="7d">7 dias</option>
						<option value="30d">30 dias</option>
						<option value="all">Todos</option>
					</Select>
				</label>
			</div>
		</div>
	);
}
export { ContactFilters };
