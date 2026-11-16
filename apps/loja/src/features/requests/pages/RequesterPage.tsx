import { Feedback } from "@chama/ui/composites";
import { PendingRequests } from "../components/PendingRequests";
import { RequestForm } from "../components/RequestForm";
import { useRequesterWorkspace } from "../model/workspace-context";
import { RequestStyles } from "../styles";

function RequesterPage() {
	const { pair, query, open } = useRequesterWorkspace();
	return (
		<div className={RequestStyles.columns}>
			<RequestForm key={pair.id} pair={pair} onExisting={open} />
			{!query.data && (query.isPending || query.isError) ? (
				<section className={RequestStyles.panel} aria-label="Acompanhamento">
					<Feedback
						loading={query.isPending}
						error={query.isError}
						retry={() => void query.refetch()}
					/>
				</section>
			) : (
				<PendingRequests contacts={query.data ?? []} open={open} />
			)}
		</div>
	);
}
export { RequesterPage };
