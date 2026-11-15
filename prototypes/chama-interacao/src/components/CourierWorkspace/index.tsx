import type { Pair } from "../../domain/contracts";
import { useContacts } from "../../hooks/useContacts";
import { CourierContent } from "../CourierContent";
import { QueryNotice } from "../QueryNotice";

function CourierWorkspace({
	pair,
	sessionId,
	unavailable,
}: {
	pair: Pair;
	sessionId: string;
	unavailable: boolean;
}) {
	const query = useContacts("courier", pair.courierId, sessionId);
	return (
		<>
			<QueryNotice
				failed={query.isError}
				hasPrevious={Boolean(query.data)}
				retry={() => void query.refetch()}
			/>
			{query.data ? (
				<CourierContent
					pair={pair}
					sessionId={sessionId}
					contacts={query.data.contacts}
					unavailable={unavailable || query.isError}
				/>
			) : !query.isError ? (
				<p className="empty-state" aria-live="polite">
					Consultando seus contatos…
				</p>
			) : (
				<div className="empty-state">
					<h1>Seus contatos</h1>
					<p>A lista está indisponível. Tente consultar novamente.</p>
				</div>
			)}
		</>
	);
}
export { CourierWorkspace };
