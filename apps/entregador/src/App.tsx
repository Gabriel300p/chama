import {
	useAdminOperationSettings,
	useContactRuntime,
	useContacts,
} from "@chama/data";
import { Participants } from "@chama/domain";
import { ServiceNotice } from "@chama/ui/composites";
import { Workspace } from "./Workspace";

function App() {
	const pair =
		Participants.find(
			(p) => p.id === new URLSearchParams(location.search).get("participant"),
		) ?? Participants[0];
	const query = useContacts();
	const settings = useAdminOperationSettings();
	const { connection, service } = useContactRuntime();
	return (
		<div className="courier-app">
			<a className="skip-link" href="#content">
				Pular para conteúdo
			</a>
			<ServiceNotice status={connection} isolated={!service.subscribe} />
			{query.data ? (
				<>
					{query.isError && (
						<div className="courier-error" role="alert">
							Não conseguimos atualizar. Você está vendo a última consulta.{" "}
							<button type="button" onClick={() => void query.refetch()}>
								Tentar novamente
							</button>
						</div>
					)}
					<Workspace
						key={pair.courierId}
						pair={pair}
						threshold={settings.data?.attentionMinutes ?? 15}
						contacts={query.data.filter((c) => c.courierId === pair.courierId)}
					/>
				</>
			) : (
				<main id="content" className="courier-loading">
					<h1>Seus contatos</h1>
					{query.isError ? (
						<div role="alert">
							<p>Não foi possível carregar seus contatos.</p>
							<button type="button" onClick={() => void query.refetch()}>
								Tentar novamente
							</button>
						</div>
					) : (
						<output>Buscando seus contatos…</output>
					)}
				</main>
			)}
		</div>
	);
}
export { App };
