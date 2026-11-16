import { Feedback } from "@chama/ui/composites";
import { History } from "../components/History";
import { useRequesterWorkspace } from "../model/workspace-context";
import { RequestStyles } from "../styles";

function HistoryPage() {
	const { query, open } = useRequesterWorkspace();
	return !query.data && (query.isPending || query.isError) ? (
		<div className={RequestStyles.panel}>
			<Feedback
				loading={query.isPending}
				error={query.isError}
				retry={() => void query.refetch()}
			/>
		</div>
	) : (
		<History contacts={query.data ?? []} open={open} />
	);
}
export { HistoryPage };
