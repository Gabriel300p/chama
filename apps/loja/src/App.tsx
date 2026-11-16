import { DemoControls, useContacts } from "@chama/demo";
import { Participants } from "@chama/domain";
import { ContactDetail, Feedback } from "@chama/ui";
import { useRouterState, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "./Header";
import { History } from "./History";
import { RecentContacts } from "./RecentContacts";
import { RequestForm } from "./RequestForm";

function App() {
	const raw = useSearch({ strict: false });
	const path = useRouterState({ select: (s) => s.location.pathname });
	const pair =
		Participants.find((p) => p.id === raw.participant) ?? Participants[0];
	const query = useContacts();
	const [detail, setDetail] = useState<string | null>(null);
	const contacts = (query.data ?? []).filter((c) => c.storeId === pair.id);
	const history = path === "/contatos";
	if (path === "/__demo") return <DemoControls />;
	return (
		<>
			<a className="skip-link" href="#content">
				Pular para conteúdo
			</a>
			<Header store={pair.store} />
			<main id="content" className="store-main">
				<div className="page-heading">
					<p className="store-eyebrow">ÁREA DO SOLICITANTE</p>
					<h1>{history ? "Meus contatos" : "Pedir retorno"}</h1>
					<p>
						{history
							? "Acompanhe suas solicitações, do envio à conversa."
							: "Conte o que precisa e peça um retorno ao entregador."}
					</p>
				</div>
				<div hidden={history}>
					<div className="store-columns">
						<RequestForm key={pair.id} pair={pair} onExisting={setDetail} />
						{query.isPending || query.isError ? (
							<Feedback
								loading={query.isPending}
								error={query.isError}
								retry={() => void query.refetch()}
							/>
						) : (
							<RecentContacts contacts={contacts} open={setDetail} />
						)}
					</div>
				</div>
				{history &&
					(query.isPending || query.isError ? (
						<Feedback
							loading={query.isPending}
							error={query.isError}
							retry={() => void query.refetch()}
						/>
					) : (
						<History contacts={contacts} open={setDetail} />
					))}
				<footer className="review-footer">
					<span>Chama · Loja</span>
					<a href="/__demo">Demonstração local</a>
				</footer>
			</main>
			<ContactDetail
				contact={contacts.find((c) => c.id === detail)}
				close={() => setDetail(null)}
			/>
		</>
	);
}
export { App };
