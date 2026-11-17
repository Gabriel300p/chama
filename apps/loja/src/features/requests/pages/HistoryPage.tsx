import { Feedback } from "@chama/ui/composites";
import { History } from "../components/History/History";
import { useRequesterWorkspace } from "../model/workspace-context";

function HistoryPage() {
	const { query, open } = useRequesterWorkspace();
	return !query.data && (query.isPending || query.isError) ? (
		<div className={"min-w-0 rounded-2xl bg-card p-5 md:rounded-[20px] md:p-7"}>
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
