import { useContacts } from "@chama/data";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { ContactDialog } from "../../../shared/components/ContactDialog";
import { PageHeader } from "../../../shared/components/PageHeader";
import { PeriodPicker } from "../../../shared/components/PeriodPicker";
import { QueryNotice } from "../../../shared/components/QueryNotice";
import { ActivityList } from "../components/ActivityList";
import { MetricStrip } from "../components/MetricStrip";
import { PendingContacts } from "../components/PendingContacts";
import { StoreDistribution } from "../components/StoreDistribution";
import { VolumeChart } from "../components/VolumeChart";
import { dashboardPeriod, selectDashboard } from "../models/dashboard";

function DashboardPage() {
	const query = useContacts();
	const search = useSearch({ strict: false });
	const navigate = useNavigate();
	const period = dashboardPeriod(search.period);
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const contacts = query.data ?? [];
	const dashboard = selectDashboard(contacts, period);
	return (
		<>
			<PageHeader
				title="Visão geral"
				description="Um olhar sobre os retornos da sua operação."
				refresh={() => void query.refetch()}
				refreshing={query.isFetching}
				updatedAt={query.dataUpdatedAt}
				actions={
					<PeriodPicker
						value={period}
						change={(value) =>
							void navigate({
								to: "/",
								search: { ...search, period: value },
								resetScroll: false,
							})
						}
					/>
				}
			/>
			<QueryNotice
				loading={query.isPending}
				error={query.isError}
				retry={() => void query.refetch()}
			/>
			{query.data && (
				<>
					<MetricStrip metrics={dashboard.metrics} />
					<p className="mb-6 mt-3 text-xs text-muted-foreground">
						Indicadores dos contatos criados no período selecionado.
					</p>
					<div className="grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,1fr)]">
						<VolumeChart contacts={contacts} period={period} />
						<StoreDistribution contacts={dashboard.selected} />
					</div>
					<div className="mt-5 grid gap-5 xl:grid-cols-2">
						<PendingContacts pending={dashboard.pending} open={setSelectedId} />
						<ActivityList contacts={contacts} period={period} />
					</div>
				</>
			)}
			<ContactDialog
				contact={contacts.find((contact) => contact.id === selectedId)}
				close={() => setSelectedId(null)}
			/>
		</>
	);
}
export { DashboardPage };
