import { Feedback } from "@chama/ui/composites";
import { PendingRequests } from "../components/PendingRequests";
import { RequestForm } from "../components/RequestForm/RequestForm";
import { useRequesterWorkspace } from "../model/workspace-context";

function RequesterPage() {
	const {
		pair,
		query,
		open,
		selected,
		select,
		compose,
		sending,
		setSending,
		interacted,
	} = useRequesterWorkspace();
	return (
		<div className="grid items-start gap-6 min-[900px]:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] min-[1100px]:gap-8">
			<RequestForm
				key={pair.id}
				pair={pair}
				selected={selected}
				select={select}
				compose={compose}
				onSending={setSending}
				focus={interacted}
			/>
			{!query.data && (query.isPending || query.isError) ? (
				<section
					className="min-w-0 rounded-2xl bg-card p-5 md:p-7"
					aria-label="Acompanhamento"
				>
					<Feedback
						loading={query.isPending}
						error={query.isError}
						retry={() => void query.refetch()}
					/>
				</section>
			) : (
				<PendingRequests
					contacts={query.data ?? []}
					open={(id) => {
						if (selected?.id === id) open(id);
						else select(id);
					}}
					selectedId={selected?.id}
					disabled={sending}
				/>
			)}
		</div>
	);
}

export { RequesterPage };
