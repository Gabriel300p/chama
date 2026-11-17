import { useAdminOperationSettings, useContacts } from "@chama/data";
import { DEFAULT_ATTENTION_MINUTES } from "@chama/domain";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ContactDialog } from "../../../shared/components/ContactDialog";
import { PageHeader } from "../../../shared/components/PageHeader";
import { PeriodPicker } from "../../../shared/components/PeriodPicker";
import { QueryNotice } from "../../../shared/components/QueryNotice";
import { ActivityList } from "../components/ActivityList";
import { DashboardSection } from "../components/DashboardSection";
import { MetricStrip } from "../components/MetricStrip";
import { PendingContacts } from "../components/PendingContacts";
import { PendingOverview } from "../components/PendingOverview";
import { StatusDistribution } from "../components/StatusDistribution";
import { StoreDistribution } from "../components/StoreDistribution";
import { VolumeChart } from "../components/VolumeChart";
import { useDashboardClock } from "../hooks/useDashboardClock";
import {
	dashboardEvaluationTime,
	dashboardPeriod,
	dashboardTimeline,
	selectDashboard,
} from "../models/dashboard";

function DashboardPage() {
	const query = useContacts();
	const operation = useAdminOperationSettings();
	const now = useDashboardClock(query.dataUpdatedAt);
	const search = useSearch({ strict: false });
	const navigate = useNavigate();
	const period = dashboardPeriod(search.period);
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const contacts = query.data ?? [];
	const timeline = useMemo(
		() => dashboardTimeline(query.data ?? []),
		[query.data],
	);
	const evaluationTime = dashboardEvaluationTime(timeline, period, now);
	const dashboard = useMemo(
		() => selectDashboard(query.data ?? [], period, new Date(evaluationTime)),
		[query.data, period, evaluationTime],
	);
	const attentionMinutes =
		operation.data?.attentionMinutes ?? DEFAULT_ATTENTION_MINUTES;
	return (
		<div className="chama-dashboard">
			<PageHeader
				title="Visão geral"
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
				hasData={query.data !== undefined}
				retry={() => void query.refetch()}
			/>
			{query.data && (
				<div className="flex flex-col gap-5">
					<DashboardSection className="order-2 lg:order-1">
						<MetricStrip metrics={dashboard.metrics} period={period} />
					</DashboardSection>
					<DashboardSection className="order-1 lg:order-2" delay={0.04}>
						<PendingOverview
							pending={dashboard.pending}
							attentionMinutes={attentionMinutes}
							now={now}
						/>
					</DashboardSection>
					<div className="order-3 grid gap-5 lg:grid-cols-12">
						<DashboardSection
							className="flex min-w-0 lg:col-span-8"
							delay={0.08}
						>
							<VolumeChart
								data={dashboard.volume}
								period={period}
								averageMinutes={dashboard.metrics.averageMinutes}
							/>
						</DashboardSection>
						<DashboardSection
							className="flex min-w-0 lg:col-span-4"
							delay={0.1}
						>
							<StatusDistribution metrics={dashboard.metrics} period={period} />
						</DashboardSection>
					</div>
					<div className="order-4 grid gap-5 xl:grid-cols-3">
						<DashboardSection className="min-w-0" delay={0.12}>
							<StoreDistribution
								stores={dashboard.stores}
								total={dashboard.metrics.total}
							/>
						</DashboardSection>
						<DashboardSection className="min-w-0" delay={0.14}>
							<PendingContacts
								pending={dashboard.pending}
								open={setSelectedId}
								attentionMinutes={attentionMinutes}
								now={now}
							/>
						</DashboardSection>
						<DashboardSection className="min-w-0" delay={0.16}>
							<ActivityList events={dashboard.activity} open={setSelectedId} />
						</DashboardSection>
					</div>
				</div>
			)}
			<ContactDialog
				contact={contacts.find((contact) => contact.id === selectedId)}
				close={() => setSelectedId(null)}
			/>
		</div>
	);
}
export { DashboardPage };
