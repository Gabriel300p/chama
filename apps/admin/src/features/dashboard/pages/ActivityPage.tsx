import { useContacts } from "@chama/data";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { PageHeader } from "../../../shared/components/PageHeader";
import { PeriodPicker } from "../../../shared/components/PeriodPicker";
import { QueryNotice } from "../../../shared/components/QueryNotice";
import { ActivityList } from "../components/ActivityList";
import { dashboardPeriod } from "../models/dashboard";

function ActivityPage() {
	const query = useContacts();
	const search = useSearch({ strict: false });
	const navigate = useNavigate();
	const period = dashboardPeriod(search.period);
	return (
		<>
			<PageHeader
				title="Atividade"
				description="Veja o que aconteceu, na ordem dos acontecimentos."
				refresh={() => void query.refetch()}
				refreshing={query.isFetching}
				updatedAt={query.dataUpdatedAt}
				actions={
					<PeriodPicker
						value={period}
						change={(value) =>
							void navigate({
								to: "/atividade",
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
				<ActivityList contacts={query.data} period={period} full />
			)}
		</>
	);
}
export { ActivityPage };
