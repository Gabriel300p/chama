import { useAdminOperationSettings, useContacts } from "@chama/data";
import { dayKey, Participants } from "@chama/domain";
import {
	CrudTableFilters,
	downloadCsv,
	FunnelFilter,
	TableQueryActions,
	TableSortControls,
	TextFilter,
	useToast,
} from "@chama/ui/composites";
import { Button } from "@chama/ui/primitives";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { useMemo } from "react";
import { PageHeader } from "../../../shared/components/PageHeader";
import { QueryNotice } from "../../../shared/components/QueryNotice";
import { useOperationClock } from "../../../shared/hooks/useOperationClock";
import { paginateRows } from "../../../shared/models/pagination";
import { DirectoryMetrics } from "../components/DirectoryMetrics";
import { DirectoryTable } from "../components/DirectoryTable";
import {
	type DirectoryKind,
	directoryColumns,
	selectDirectoryRows,
} from "../models/directory";
import { exportDirectory } from "../models/export";
import {
	type DirectorySearch,
	DirectorySearchSchema,
	resolveDirectorySearch,
} from "../schemas/search";

function DirectoryPage({ kind }: { kind: DirectoryKind }) {
	const raw = useSearch({ strict: false });
	const navigate = useNavigate();
	const filters = resolveDirectorySearch(raw);
	const query = useContacts();
	const operation = useAdminOperationSettings();
	const { showToast } = useToast();
	const definitions = directoryColumns(kind);
	const update = (patch: Partial<DirectorySearch>) =>
		void navigate({
			to: kind === "stores" ? "/lojas" : "/entregadores",
			search: { ...raw, ...filters, page: 1, ...patch },
			replace: patch.search !== undefined,
			resetScroll: false,
		});
	const { search, store, courier, period, availability, sort, direction } =
		filters;
	const criteria = useMemo(
		() => ({ search, store, courier, period, availability, sort, direction }),
		[search, store, courier, period, availability, sort, direction],
	);
	const nowStamp = useOperationClock(query.dataUpdatedAt).getTime();
	const selection = useMemo(
		() =>
			selectDirectoryRows(
				Participants,
				query.data ?? [],
				operation.data,
				kind,
				criteria,
				new Date(nowStamp),
			),
		[query.data, operation.data, kind, criteria, nowStamp],
	);
	const result = {
		...selection,
		...paginateRows(selection.all, filters.page, filters.pageSize),
	};

	const entity = kind === "stores" ? filters.store : filters.courier;
	const chips = [
		...(filters.search.trim()
			? [
					{
						id: "search",
						label: `Busca: ${filters.search.trim()}`,
						onRemove: () => update({ search: "" }),
					},
				]
			: []),
		...(entity !== "all"
			? [
					{
						id: "entity",
						label: `${kind === "stores" ? "Loja" : "Entregador"}: ${Participants.find((pair) => (kind === "stores" ? pair.id : pair.courierId) === entity)?.[kind === "stores" ? "store" : "courier"] ?? entity}`,
						onRemove: () => update({ store: "all", courier: "all" }),
					},
				]
			: []),
		...(kind === "stores" && filters.availability !== "all"
			? [
					{
						id: "availability",
						label:
							filters.availability === "paused" ? "Pausadas" : "Disponíveis",
						onRemove: () => update({ availability: "all" }),
					},
				]
			: []),
	].map((chip) => ({ ...chip, removeLabel: `Remover filtro: ${chip.label}` }));
	const refresh = () => {
		void query.refetch();
		if (kind === "stores") void operation.refetch();
	};
	return (
		<>
			<PageHeader
				title={kind === "stores" ? "Lojas" : "Entregadores"}
				refresh={refresh}
				refreshing={
					query.isFetching || (kind === "stores" && operation.isFetching)
				}
				updatedAt={
					kind === "stores" && operation.dataUpdatedAt
						? Math.min(query.dataUpdatedAt, operation.dataUpdatedAt)
						: query.dataUpdatedAt
				}
			/>
			<QueryNotice
				loading={query.isPending}
				error={query.isError}
				hasData={query.data !== undefined}
				retry={refresh}
			/>
			{kind === "stores" && operation.isError && (
				<div
					role="alert"
					className="mb-4 flex flex-wrap items-center gap-3 rounded-xl bg-card p-4 text-sm"
				>
					Disponibilidade indisponível. Os demais dados continuam visíveis.
					<Button variant="outline" onClick={() => void operation.refetch()}>
						Tentar novamente
					</Button>
				</div>
			)}
			{query.data && (
				<>
					<DirectoryMetrics
						count={result.all.length}
						kind={kind}
						metrics={result.metrics}
					/>
					<section
						aria-label={
							kind === "stores"
								? "Consulta de lojas"
								: "Consulta de entregadores"
						}
						className="overflow-hidden rounded-3xl bg-card p-5 shadow-admin-shell sm:p-6"
					>
						<CrudTableFilters
							className="mb-5"
							chips={chips}
							hasActiveFilters={chips.length > 0}
							onReset={() =>
								update({
									search: "",
									store: "all",
									courier: "all",
									availability: "all",
								})
							}
							resetLabel="Limpar filtros"
							search={
								<TextFilter
									className="w-full sm:w-72"
									value={filters.search}
									onChange={(search) => update({ search })}
									placeholder="Nome ou telefone…"
									aria-label={
										kind === "stores" ? "Buscar loja" : "Buscar entregador"
									}
									clearLabel="Limpar busca"
								/>
							}
							actions={
								<TableQueryActions
									columns={definitions}
									hidden={filters.hidden}
									onHiddenChange={(hidden) => update({ hidden })}
									disabled={!result.all.length}
									onExport={() => {
										downloadCsv(
											exportDirectory(result.all, kind, filters.hidden),
											`chama-${kind === "stores" ? "lojas" : "entregadores"}-${dayKey(new Date())}.csv`,
										);
										showToast({
											type: "success",
											title: "CSV gerado",
											message: `${result.all.length} ${kind === "stores" ? (result.all.length === 1 ? "loja exportada" : "lojas exportadas") : result.all.length === 1 ? "entregador exportado" : "entregadores exportados"}.`,
										});
									}}
								/>
							}
						>
							<FunnelFilter
								title="Período dos contatos"
								selectionMode="single"
								value={filters.period === "all" ? [] : [filters.period]}
								options={[
									{ value: "today", label: "Hoje" },
									{ value: "7d", label: "7 dias" },
									{ value: "30d", label: "30 dias" },
								]}
								onChange={(values) =>
									update({
										period: DirectorySearchSchema.shape.period.parse(
											values[0] ?? "all",
										),
									})
								}
								placeholder="Buscar período…"
								emptyLabel="Nenhuma opção encontrada"
								clearLabel="Todos os períodos"
							/>
							{kind === "stores" && (
								<FunnelFilter
									title="Disponibilidade"
									selectionMode="single"
									value={
										filters.availability === "all" ? [] : [filters.availability]
									}
									options={[
										{ value: "available", label: "Disponíveis" },
										{ value: "paused", label: "Pausadas" },
									]}
									onChange={(values) =>
										update({
											availability:
												DirectorySearchSchema.shape.availability.parse(
													values[0] ?? "all",
												),
										})
									}
									placeholder="Buscar disponibilidade…"
									emptyLabel="Nenhuma opção encontrada"
									clearLabel="Todas as lojas"
								/>
							)}
						</CrudTableFilters>
						<TableSortControls
							sort={filters.sort}
							direction={filters.direction}
							options={definitions.map((column) => ({
								value: column.id as DirectorySearch["sort"],
								label: column.label,
							}))}
							onChange={update}
						/>
						<DirectoryTable
							kind={kind}
							rows={result.rows}
							total={result.all.length}
							page={result.page}
							filters={filters}
							update={update}
						/>
					</section>
				</>
			)}
		</>
	);
}
export { DirectoryPage };
