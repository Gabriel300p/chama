import { useState } from "react";
import type { Pair } from "../../domain/contracts";
import { useContacts } from "../../hooks/useContacts";
import { ContactDetails } from "../ContactDetails";
import { QueryNotice } from "../QueryNotice";
import { RequestForm } from "../RequestForm";
import { StoreTracking } from "../StoreTracking";

function StoreWorkspace({
	pair,
	sessionId,
	paused,
	unavailable,
}: {
	pair: Pair;
	sessionId: string;
	paused: boolean;
	unavailable: boolean;
}) {
	const query = useContacts("store", pair.id, sessionId);
	const [detail, setDetail] = useState<{
		id: string;
		opener: HTMLElement | null;
	} | null>(null);
	const contacts = query.data?.contacts ?? [];
	const open = (id: string, opener: HTMLElement | null) =>
		setDetail({ id, opener });
	return (
		<>
			<div className="page-intro">
				<p className="eyebrow">{pair.storeName}</p>
				<h1>Precisa falar sobre uma entrega?</h1>
				<p>Peça um retorno e acompanhe a conversa com o entregador.</p>
			</div>
			<QueryNotice
				failed={query.isError}
				hasPrevious={Boolean(query.data)}
				retry={() => void query.refetch()}
			/>
			<div className="store-grid">
				<RequestForm
					pair={pair}
					sessionId={sessionId}
					paused={paused}
					unavailable={unavailable || query.isError}
					onExisting={(id) =>
						open(
							id,
							document.getElementById(`contact-${id}`) ??
								document.getElementById("send-request"),
						)
					}
				/>
				<StoreTracking
					contacts={contacts}
					loading={query.isPending}
					failed={query.isError && !query.data}
					open={open}
				/>
			</div>
			<ContactDetails
				contact={contacts.find((contact) => contact.id === detail?.id)}
				opener={detail?.opener ?? null}
				close={() => setDetail(null)}
			/>
		</>
	);
}
export { StoreWorkspace };
